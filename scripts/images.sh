#!/bin/sh
# Makes the web images in static/images/ (and the favicons in static/) from their originals,
# with sips, so it runs on macOS only. The outputs are kept in the repository; run it again
# after adding or replacing an original.
#
#   bun run images
#   SCREENSHOTS=/path/to/shots DUVET_ICON=/path/to/icon.png bun run images
#
# - Screenshots: every image named in src/lib/duvet-screens.ts (its `src: '…'` values, such as
#   mac-chat-dark) is made from the 3840×2400 original <src>-bg.png as JPEGs 1280, 1920 and
#   2880 px wide in static/images/duvet/. The folder is emptied first, so it holds only what the
#   carousel shows. Add the slide to duvet-screens.ts, then run this.
# - Open Graph image: 1200×630, the dark chat screenshot cropped to that shape.
# - Avatar (assets/avatar.jpg): 96 and 192 px, plus the favicon and the Apple touch icon.
# - Duvet's app icon: 32, 64 and 96 px.
set -eu

root=$(cd "$(dirname "$0")/.." && pwd)
shots=${SCREENSHOTS:-$root/../screenshots/duvet}
icon=${DUVET_ICON:-$root/../desktop-electrobun/icon.iconset/icon_128x128@2x.png}
avatar=$root/assets/avatar.jpg
out=$root/static/images
quality=80

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$out/duvet"

# jpeg <source> <width> <destination>
jpeg() {
	sips -s format jpeg -s formatOptions "$quality" --resampleWidth "$2" "$1" --out "$3" >/dev/null
}

# square <source> <size> <format> <destination>
square() {
	sips -s format "$3" -z "$2" "$2" "$1" --out "$4" >/dev/null
}

names=$(sed -n "s/.*src: '\([a-z0-9-]*\)'.*/\1/p" "$root/src/lib/duvet-screens.ts")
for name in $names; do
	if [ ! -e "$shots/$name-bg.png" ]; then
		echo "missing $shots/$name-bg.png (named in src/lib/duvet-screens.ts)" >&2
		exit 1
	fi
done
rm -f "$out"/duvet/*.jpg
count=0
for name in $names; do
	for width in 1280 1920 2880; do
		jpeg "$shots/$name-bg.png" "$width" "$out/duvet/$name-$width.jpg"
	done
	count=$((count + 1))
	echo "screen: $name"
done
echo "$count screen images from $shots"

# 1200×630 is 1.905:1, so the 3840×2400 shot keeps its full width at 2016 px tall, centred.
chat=$shots/mac-chat-dark-bg.png
if [ -e "$chat" ]; then
	sips -c 2016 3840 "$chat" --out "$tmp/og.png" >/dev/null
	sips -s format jpeg -s formatOptions 82 -z 630 1200 "$tmp/og.png" --out "$out/og.jpg" >/dev/null
	echo "og: images/og.jpg"
fi

if [ -e "$avatar" ]; then
	sips -s format jpeg -s formatOptions 85 -z 96 96 "$avatar" --out "$out/avatar-96.jpg" >/dev/null
	sips -s format jpeg -s formatOptions 85 -z 192 192 "$avatar" --out "$out/avatar-192.jpg" >/dev/null
	square "$avatar" 48 png "$root/static/favicon.png"
	square "$avatar" 180 png "$root/static/apple-touch-icon.png"
	echo "avatar: images/avatar-96.jpg, images/avatar-192.jpg, favicon.png, apple-touch-icon.png"
fi

if [ -e "$icon" ]; then
	for size in 32 64 96; do
		square "$icon" "$size" png "$out/duvet-icon-$size.png"
	done
	echo "duvet icon: images/duvet-icon-{32,64,96}.png"
fi
