# SocioSolve mobile app

This Flutter client includes language selection, onboarding, issue filing, recent activity, report details and account screens. The repositories under `lib/data/repositories` call the SocioSolve API. Some screens use sample data. See the [project guide](../README.md) for the API and database setup.

## Run a local demonstration

Use Flutter with Dart 3.11 or a compatible later Dart 3 release. Start the development API and run these commands from this directory.

```sh
flutter pub get
flutter analyze
flutter run
```

The API defaults to `http://localhost:8000/api/v1`. On Android run `adb reverse tcp:8000 tcp:8000` for the connected device or emulator. For a different local host, pass `--dart-define=API_BASE_URL=<reachable-api-url>` to Flutter with the complete API path.

## Authentication and release checks

[DemoConfig](lib/core/config/api_config.dart) selects demo login for every build. The API must also permit demo sessions. Production configuration disables the server endpoint. Before release, wire the client to production authentication and verify OTP delivery, sign-in, logout, report submission and recovery on a device. Keep credentials out of build arguments.

The web and Python checks cover separate components. Run mobile build and device checks with the appropriate Android or Apple toolchain.
