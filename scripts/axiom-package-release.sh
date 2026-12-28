#!/bin/bash
set -euo pipefail
if [[ $# -ne 1 || ! -d "$1" ]]; then echo 'Usage: bash scripts/axiom-package-release.sh "/path/to/AXIOM PRO 2027.app"' >&2; exit 1; fi
APP="$1"
PLIST="$APP/Contents/Info.plist"
VERSION=$(/usr/libexec/PlistBuddy -c 'Print :CFBundleShortVersionString' "$PLIST")
BUILD=$(/usr/libexec/PlistBuddy -c 'Print :CFBundleVersion' "$PLIST")
EXE=$(/usr/libexec/PlistBuddy -c 'Print :CFBundleExecutable' "$PLIST")
BUNDLE=$(/usr/libexec/PlistBuddy -c 'Print :CFBundleIdentifier' "$PLIST")
[[ "$BUNDLE" == "com.slatermediacompany.STechEditor" ]] || { echo "Wrong app bundle ID."; exit 1; }
[[ "$VERSION" =~ ^[0-9]+(\.[0-9]+){0,2}$ && "$BUILD" =~ ^[1-9][0-9]*$ ]] || { echo "Unexpected version/build."; exit 1; }
/usr/bin/codesign --verify --deep --strict "$APP"
SIGNING=$(/usr/bin/codesign -dv --verbose=4 "$APP" 2>&1)
grep -q 'Authority=Developer ID Application:' <<<"$SIGNING" || { echo "Developer ID distribution signature required."; exit 1; }
xcrun stapler validate "$APP"
/usr/sbin/spctl --assess --type execute --verbose=4 "$APP"
ARCHS=$(lipo -archs "$APP/Contents/MacOS/$EXE")
[[ "$ARCHS" == *arm64* && "$ARCHS" == *x86_64* ]] || { echo "Not a universal build: $ARCHS. Stopping."; exit 1; }
OUT=$(mktemp -d "$HOME/AXIOM-Publish.XXXXXX")
ARCHIVE="AXIOM-PRO-2027-${VERSION}-build${BUILD}.zip"
ditto -c -k --keepParent "$APP" "$OUT/$ARCHIVE"
echo "Archive: $OUT/$ARCHIVE"
echo "Upload to private axiom-insider bucket: releases/$BUILD/$ARCHIVE"
echo "Version $VERSION, build $BUILD, architectures: $ARCHS"
du -h "$OUT/$ARCHIVE"
