# react-native-multicolumn-modal-picker

## A modal picker for React Native on Android, iOS, and Web. Features up to 3 configurable columns, optional search, theming, and localization. Easy to adapt to any design

[![npm version](https://img.shields.io/npm/v/react-native-multicolumn-modal-picker?logo=npm&logoColor=white)](https://www.npmjs.com/package/react-native-multicolumn-modal-picker)
[![downloads](https://img.shields.io/npm/dm/react-native-multicolumn-modal-picker?label=downloads)](https://www.npmjs.com/package/react-native-multicolumn-modal-picker)
[![CI](https://github.com/iamRio/react-native-multicolumn-modal-picker/actions/workflows/npm-publish.yml/badge.svg?branch=main)](https://github.com/iamRio/react-native-multicolumn-modal-picker/actions/workflows/npm-publish.yml)
[![codecov](https://codecov.io/gh/iamRio/react-native-multicolumn-modal-picker/branch/main/graph/badge.svg)](https://codecov.io/gh/iamRio/react-native-multicolumn-modal-picker)
[![license](https://img.shields.io/npm/l/react-native-multicolumn-modal-picker?color=green)](https://github.com/iamRio/react-native-multicolumn-modal-picker/blob/main/LICENSE)
[![Platforms: Android, iOS, Web](https://img.shields.io/badge/Platforms-Android%20%7C%20iOS%20%7C%20Web-8B5CF6)](https://github.com/iamRio/react-native-multicolumn-modal-picker)
[![Support on Patreon](https://img.shields.io/badge/support-Patreon-FF424D?logo=patreon&logoColor=white)](https://www.patreon.com/rio_fores)
[![Support on Ko-fi](https://img.shields.io/badge/support-Ko--fi-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/rio_fores)

[**▶ Download Fores Play for Android and try the picker (APK)**](https://github.com/iamRio/react-native-multicolumn-modal-picker/releases/download/fores-play-apk/fores-play.apk)

[**▶ Try the interactive web demo**](https://playground.getfores.com/)

The web demo is a quick way to try the picker in your browser. Its appearance and interaction can differ from the native iOS and Android experience.

<!-- markdownlint-disable MD033 -->
<p align="center">
  <img src="https://raw.githubusercontent.com/iamRio/react-native-multicolumn-modal-picker/main/assets/features-overview.svg" alt="The eight picker features beside an Android phone showing a coffee app and a three-column latte customization picker." width="100%" />
</p>
<!-- markdownlint-enable MD033 -->

## See it in action

<!-- markdownlint-disable MD033 -->
<table width="100%">
  <tr>
    <td width="33%" align="center" valign="middle">
      <img src="https://img.shields.io/badge/ANDROID-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android" height="28" /><br/>
    </td>
    <td width="33%" align="center" valign="middle">
      <img src="https://img.shields.io/badge/iOS-000000?style=for-the-badge&logo=apple&logoColor=white" alt="iOS" height="28" /><br/>
    </td>
    <td width="33%" align="center" valign="middle">
      <img src="https://img.shields.io/badge/WEB-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Web" height="28" /><br/>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center" valign="middle">
      <img src="https://raw.githubusercontent.com/iamRio/react-native-multicolumn-modal-picker/main/assets/picker-android.gif" alt="Three-column picker running on Android" width="100%" /><br/>
    </td>
    <td width="33%" align="center" valign="middle">
      <img src="https://raw.githubusercontent.com/iamRio/react-native-multicolumn-modal-picker/main/assets/picker-ios.gif" alt="Native iOS picker with search" width="100%" /><br/>
    </td>
    <td width="33%" align="center" valign="middle">
      <img src="https://raw.githubusercontent.com/iamRio/react-native-multicolumn-modal-picker/main/assets/picker-web.gif" alt="Two-column picker running in a web browser" width="100%" /><br/>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center" valign="middle">
      <sub>Three configurable columns</sub>
    </td>
    <td width="33%" align="center" valign="middle">
      <sub>Native picker with search</sub>
    </td>
    <td width="33%" align="center" valign="middle">
      <sub>Two columns in the browser</sub>
    </td>
  </tr>
</table>
<!-- markdownlint-enable MD033 -->

## Requirements

- React `>=18.2.0`
- React Native `>=0.72.10`
- `react-native-safe-area-context` `>=4.6.3`
- iOS: `@react-native-picker/picker` `>=2.4.10` (optional peer dependency; required when targeting iOS)
- Web: `react-native-web` `>=0.19.0` and `react-dom` `>=18.2.0` (optional peer dependencies; required when targeting Web)
- Android, iOS or Web

## Installation

Choose the command for the package manager used by your project:

| npm                                                 | pnpm                                             | Yarn                                             | Bun                                             |
| --------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------ | ----------------------------------------------- |
| `npm install react-native-multicolumn-modal-picker` | `pnpm add react-native-multicolumn-modal-picker` | `yarn add react-native-multicolumn-modal-picker` | `bun add react-native-multicolumn-modal-picker` |

The package is published on npm and works with every npm-compatible package manager. Use your project's existing package manager consistently.

### For Expo projects

The package supports Expo SDK 49 and later, including SDK 58. This applies only to Expo projects; bare React Native projects do not require Expo.

For Expo projects, use the Expo CLI so it can resolve compatible native dependency versions:

```bash
npx expo install react-native-multicolumn-modal-picker react-native-safe-area-context
```

`react-native-safe-area-context` is required on all supported platforms to keep the modal clear of device safe areas. For Expo projects targeting Web, install the optional Web peer dependencies with:

```bash
npx expo install react-dom react-native-web
```

Install the native picker separately when the app targets iOS:

```bash
npx expo install @react-native-picker/picker
```

`@react-native-picker/picker` is an optional peer dependency used for the native iOS picker columns. Android uses the package's built-in scrollable wheel and does not require this dependency.

## Usage

### Plan and billing picker

```tsx
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import MultiColumnModalPicker from "react-native-multicolumn-modal-picker";

const plans = [
  { label: "Starter", value: "starter" },
  { label: "Creator", value: "creator" },
  { label: "Studio", value: "studio" },
  { label: "Enterprise", value: "enterprise" },
];

const billingCycles = [
  { label: "Monthly", value: "monthly" },
  { label: "Yearly", value: "yearly" },
  { label: "Two years", value: "two-years" },
];

const TwoColumnsExample = () => {
  const [visible, setVisible] = useState(false);
  const [plan, setPlan] = useState("creator");
  const [billingCycle, setBillingCycle] = useState("yearly");
  const selectedPlan = plans.find((item) => item.value === plan);
  const selectedBillingCycle = billingCycles.find(
    (item) => item.value === billingCycle,
  );

  return (
    <View>
      <Pressable onPress={() => setVisible(true)}>
        <Text>Explore plans</Text>
      </Pressable>
      <Text>
        {selectedPlan?.label} / {selectedBillingCycle?.label}
      </Text>

      <MultiColumnModalPicker
        visible={visible}
        theme="night"
        actionButtonsPosition="bottom"
        title="Choose a plan"
        submitButtonText="Apply selection"
        cancelButtonText="Cancel"
        columns={[plans, billingCycles]}
        columnTitles={["Plan", "Billing cycle"]}
        selectedValues={[plan, billingCycle]}
        itemStyle={{ color: "#F5F8FC", fontSize: 18 }}
        horizontalPadding={0}
        customColorScheme={{
          night: {
            modalBackground: "#101A2A",
            overlay: "rgba(5, 12, 24, 0.72)",
            buttonText: "#79E2C0",
            pickerItemText: "#F5F8FC",
            cancelText: "#FF9E9E",
          },
        }}
        onValueChange={(value, columnIndex) => {
          if (typeof value !== "string") return;
          if (columnIndex === 0) setPlan(value);
          if (columnIndex === 1) setBillingCycle(value);
        }}
        onClose={() => setVisible(false)}
      />
    </View>
  );
};
```

`onClose` runs after either flow. Backdrop taps respect whether the picker requires explicit confirmation: when Submit is visible, a tap cancels, restores the values from when the modal opened, and calls `onCancel` (if provided) before `onClose`. When Submit is hidden, a tap submits instead, calling `onSubmit` (if provided) before `onClose`.

The cancel button and the modal request-close event also restore the values from when the modal opened, call `onCancel` (if provided), and then call `onClose`.

### Destination search picker

Search is available when exactly one column is active. This example demonstrates a destination-selection flow.

```tsx
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import MultiColumnModalPicker from "react-native-multicolumn-modal-picker";

const destinations = [
  { label: "Copenhagen · CPH", value: "CPH", city: "Copenhagen" },
  { label: "Lisbon · LIS", value: "LIS", city: "Lisbon" },
  { label: "London · LHR", value: "LHR", city: "London" },
  { label: "Mexico City · MEX", value: "MEX", city: "Mexico City" },
  { label: "New York · JFK", value: "JFK", city: "New York" },
  { label: "Paris · CDG", value: "CDG", city: "Paris" },
  { label: "Seoul · ICN", value: "ICN", city: "Seoul" },
  { label: "Tokyo · HND", value: "HND", city: "Tokyo" },
];

const SingleColumnWithSearchExample = () => {
  const [visible, setVisible] = useState(false);
  const [destinationCode, setDestinationCode] = useState("CDG");
  const [lastAction, setLastAction] = useState<"ready" | "selected" | "kept">(
    "ready",
  );
  const [isSearching, setIsSearching] = useState(false);
  const selectedDestination = destinations.find(
    (item) => item.value === destinationCode,
  );

  return (
    <View>
      <Pressable onPress={() => setVisible(true)}>
        <Text>Search destinations</Text>
      </Pressable>
      <Text>
        Destination: {selectedDestination?.city} ({destinationCode})
      </Text>
      <Text>
        {isSearching
          ? "Searching destinations…"
          : lastAction === "ready"
            ? "Where would you like to go?"
            : lastAction === "selected"
              ? "Destination selected"
              : "Destination unchanged"}
      </Text>

      <MultiColumnModalPicker
        visible={visible}
        enableSearch
        theme="auto"
        actionButtonsPosition="bottom"
        submitButtonText="Choose destination"
        cancelButtonText="Cancel"
        columns={[destinations]}
        selectedValues={[destinationCode]}
        rightInfo={destinationCode}
        searchPlaceholder="Search by city or airport code"
        searchBarBorderRadius={18}
        searchClearButtonBorderRadius={16}
        actionButtonsBorderRadius={20}
        searchBoxStyle={{
          width: "92%",
          minHeight: 52,
          borderColor: "rgba(128, 128, 128, 0.28)",
          borderWidth: 1,
        }}
        horizontalPadding={0}
        onValueChange={(value) => {
          if (typeof value === "string") setDestinationCode(value);
        }}
        onSearchFocus={() => setIsSearching(true)}
        onSearchBlur={() => setIsSearching(false)}
        onSubmit={() => setLastAction("selected")}
        onCancel={() => setLastAction("kept")}
        onClose={() => setVisible(false)}
      />
    </View>
  );
};
```

## API

### Public types

TypeScript types are available for picker props, values, columns, locales, themes, palettes, and callbacks.

### Picker props

The table summarizes the available props, types, and defaults.

| Category             | Prop                          | Type                                                                             | Default                                | Description                                                                                                                                                                             |
| -------------------- | ----------------------------- | -------------------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Presentation**     | `modalAnimationType`          | `"none" \| "slide" \| "fade"`                                                    | `"slide"`                              | Native transition for showing or hiding the picker.                                                                                                                                     |
|                      | `modalPosition`               | `"bottom" \| "center" \| "top"`                                                  | bottom on compact layouts; center wide | Positions the picker and its cancel action. The default is centered in landscape or when the shorter window dimension is at least 600 px. Centered pickers use the `"fade"` transition. |
|                      | `visible`                     | `boolean`                                                                        | `required`                             | Controls modal visibility.                                                                                                                                                              |
| **Columns & values** | `columns`                     | `readonly [PickerColumn, PickerColumn?, PickerColumn?]`                          | `undefined`                            | Full column set passed as a tuple.                                                                                                                                                      |
|                      | `columnTitles`                | `readonly [string?, string?, string?]`                                           | `undefined`                            | Optional titles displayed above the corresponding non-empty columns.                                                                                                                    |
|                      | `rightInfo`                   | `string`                                                                         | `undefined`                            | Static text displayed to the right side of the picker columns.                                                                                                                          |
|                      | `selectedValues`              | `readonly [PickerValue \| null, (PickerValue \| null)?, (PickerValue \| null)?]` | `undefined`                            | Selected values for all columns.                                                                                                                                                        |
| **Content**          | `title`                       | `string`                                                                         | `undefined`                            | Optional title shown above the picker.                                                                                                                                                  |
| **Selection**        | `onValueChange`               | `(value: PickerValue \| null, columnIndex: number, index?: number) => void`      | `undefined`                            | Called when a picker value changes.                                                                                                                                                     |
| **Actions**          | `actionButtonsPosition`       | `ActionButtonsPosition`                                                          | `"none"`                               | `"bottom"` puts submit inside the modal and cancel below; `"bottomInline"` places both buttons in a row below the picker.                                                               |
|                      | `cancelButtonText`            | `string`                                                                         | `undefined`                            | Custom text for the cancel button. If omitted, the localized default applies.                                                                                                           |
|                      | `onCancel`                    | `() => void`                                                                     | `undefined`                            | Called when the user cancels without submitting.                                                                                                                                        |
|                      | `onClose`                     | `() => void`                                                                     | `required`                             | Called when the modal closes.                                                                                                                                                           |
|                      | `onSubmit`                    | `() => void`                                                                     | `undefined`                            | Called when the user submits the current selection.                                                                                                                                     |
|                      | `showCancelButton`            | `boolean`                                                                        | `true`                                 | Shows or hides the cancel button in the selected layout.                                                                                                                                |
|                      | `showSubmitButton`            | `boolean`                                                                        | `true`                                 | Shows or hides the submit button in the selected layout.                                                                                                                                |
|                      | `submitButtonText`            | `string`                                                                         | `undefined`                            | Custom text for the submit button. If omitted, the localized default applies.                                                                                                           |
| **Search**           | `enableSearch`                | `boolean`                                                                        | `false`                                | Enables search in single-column mode.                                                                                                                                                   |
|                      | `onSearchBlur`                | `() => void`                                                                     | `undefined`                            | Called when the rendered search field loses focus. Only applies with search enabled and one active column.                                                                              |
|                      | `onSearchFocus`               | `() => void`                                                                     | `undefined`                            | Called when the rendered search field receives focus. Only applies with search enabled and one active column.                                                                           |
|                      | `searchMaxLength`             | `number \| null`                                                                 | `30`                                   | Maximum number of characters in the search field. Must be a positive integer; set to `null` for no limit.                                                                               |
|                      | `searchPlaceholder`           | `string`                                                                         | `undefined`                            | Custom placeholder for the search field. If omitted, the localized default applies.                                                                                                     |
| **Behavior**         | `showColumnNavigationButtons` | `boolean \| readonly [boolean?, boolean?, boolean?]`                             | automatic                              | Controls column navigation buttons on every platform. A boolean applies to all columns; a tuple overrides columns individually.                                                         |
| **Localization**     | `locale`                      | `PickerLocale`                                                                   | device locale, then `"en"`             | Localizes the built-in default texts when explicit overrides are not provided.                                                                                                          |

Set `showSubmitButton` or `showCancelButton` to `false` to hide either action. To show only the cancel button below the modal, use `actionButtonsPosition="bottom"` with `showSubmitButton={false}`.

When no submit button is rendered, choosing an item in a single-column picker submits the selection and closes the modal automatically. With multiple columns, the picker stays open so the user can finish changing values; tapping the backdrop submits the current selection. When the submit button is rendered, tapping the backdrop cancels and restores values from when the modal opened. The device back action also cancels and restores the initial values.

`modalAnimationType` controls the transition: `"slide"`, `"fade"`, or `"none"`. The backdrop follows `"slide"` and `"fade"` or appears immediately with `"none"`. Centered pickers use `"fade"`. If a focused search field causes keyboard flicker during a transition, use `"none"`.

By default, column navigation buttons are shown only on non-touch Web devices and hidden on native platforms. Set `showColumnNavigationButtons` to `true` or `false` to show or hide them on every platform, or pass a tuple such as `[true, false]` to control columns independently. Unspecified tuple slots use the default behavior.

### Styling props

Style props customize the corresponding text or container. Use `customColorScheme` to change picker colors; it supports separate light, dark, and named themes.

| Category                | Prop                             | Type                                              | Purpose                                                                      |
| ----------------------- | -------------------------------- | ------------------------------------------------- | ---------------------------------------------------------------------------- |
| **Theme & palette**     | `customColorScheme`              | `Partial<Record<string, Partial<PickerPalette>>>` | Overrides selected colors in built-in or named themes.                       |
|                         | `theme`                          | `PickerThemeName`                                 | Selects the palette; by default, follows the device's light or dark setting. |
| **Container & layout**  | `horizontalPadding`              | `number`                                          | Adds horizontal space around the picker columns.                             |
|                         | `modalBorderRadius`              | `number`                                          | Sets the modal container's corner radius.                                    |
|                         | `titleStyle`                     | `StyleProp<TextStyle>`                            | Styles the modal title.                                                      |
| **Columns & selection** | `itemStyle`                      | `StyleProp<TextStyle>`                            | Styles the labels for picker items.                                          |
|                         | `columnTitleStyle`               | `StyleProp<TextStyle>`                            | Styles titles displayed above picker columns.                                |
|                         | `rightInfoTextStyle`             | `StyleProp<TextStyle>`                            | Styles the informational text displayed beside a single column.              |
|                         | `selectionHighlightBorderRadius` | `number`                                          | Sets the selected-row highlight's corner radius on Android.                  |
| **Action buttons**      | `actionButtonsBorderRadius`      | `number`                                          | Sets the corner radius for buttons outside the modal.                        |
|                         | `cancelButtonContainerStyle`     | `StyleProp<ViewStyle>`                            | Styles the cancel button's touchable area.                                   |
|                         | `cancelButtonTextStyle`          | `StyleProp<TextStyle>`                            | Styles the cancel button label.                                              |
|                         | `submitButtonContainerStyle`     | `StyleProp<ViewStyle>`                            | Styles the submit button's touchable area.                                   |
|                         | `submitButtonTextStyle`          | `StyleProp<TextStyle>`                            | Styles the submit button label.                                              |
| **Search field**        | `searchBarBorderRadius`          | `number`                                          | Sets the search field's corner radius.                                       |
|                         | `searchBoxStyle`                 | `StyleProp<ViewStyle>`                            | Styles the search field container.                                           |
|                         | `searchClearButtonBorderRadius`  | `number`                                          | Sets the clear-search button's corner radius.                                |
|                         | `searchTextStyle`                | `StyleProp<TextStyle>`                            | Styles text entered in the search field.                                     |

The Android wheel shows a selected-row highlight. Set `selectionHighlight` in `customColorScheme` and use `selectionHighlightBorderRadius` to style it. On iOS, the native picker controls its own selection appearance and item alignment.

### Deprecated aliases

The following props are still supported for compatibility and should be replaced in new code. They remain available to avoid breaking existing integrations and are expected to be removed in a future major version.

| Deprecated prop/value                                | Deprecated since | Replace with                                                  | Notes                                                                                               |
| ---------------------------------------------------- | ---------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `acceptButtonText`                                   | `1.2.0`          | `submitButtonText`                                            | Kept for backward compatibility.                                                                    |
| `acceptButtonTextStyle`                              | `1.2.0`          | `submitButtonTextStyle`                                       | Kept for backward compatibility.                                                                    |
| `actionButtons`                                      | `1.1.1`          | `actionButtonsPosition`                                       | Kept for backward compatibility.                                                                    |
| `actionButtonsBorderColor`                           | `1.1.0`          | `customColorScheme`                                           | Legacy color alias; prefer the palette override model.                                              |
| `actionButtonsPosition="cancel"`                     | `1.2.0`          | `actionButtonsPosition="bottom"` + `showSubmitButton={false}` | Kept for backward compatibility; shows only cancel unless submit is enabled.                        |
| `bgColor`                                            | `1.1.0`          | `customColorScheme`                                           | Legacy color alias; prefer the palette override model.                                              |
| `cancelButtonBgColor`                                | `1.1.0`          | `customColorScheme`                                           | Legacy color alias; prefer the palette override model.                                              |
| `column1`, `column2`, `column3`                      | `1.1.1`          | `columns`                                                     | Each legacy prop fills its corresponding slot only when that slot in `columns` is undefined.        |
| `hPadding`                                           | `1.1.0`          | `horizontalPadding`                                           | Kept for backward compatibility.                                                                    |
| `onAccept`                                           | `1.2.0`          | `onSubmit`                                                    | Kept for backward compatibility.                                                                    |
| `onValueChange1`                                     | `1.1.1`          | `onValueChange`                                               | Kept for backward compatibility.                                                                    |
| `onValueChange2`                                     | `1.1.1`          | `onValueChange`                                               | Kept for backward compatibility.                                                                    |
| `onValueChange3`                                     | `1.1.1`          | `onValueChange`                                               | Kept for backward compatibility.                                                                    |
| `onValuesChange`                                     | `1.1.1`          | `onValueChange`                                               | Kept for backward compatibility.                                                                    |
| `pickerItemTextStyle`                                | `1.1.1`          | `itemStyle`                                                   | Deprecated alias for item label styling; use `itemStyle` in new code.                               |
| `searchBar`                                          | `1.1.0`          | `enableSearch`                                                | Kept for backward compatibility.                                                                    |
| `searchElementsColor`                                | `1.1.0`          | `customColorScheme`                                           | Legacy color alias; prefer the palette override model.                                              |
| `selectionHighlightColor`                            | `1.1.0`          | `customColorScheme`                                           | Legacy color override for the Android selected-row highlight.                                       |
| `selectedValue1`, `selectedValue2`, `selectedValue3` | `1.1.1`          | `selectedValues`                                              | Each legacy prop fills its corresponding slot only when that slot in `selectedValues` is undefined. |

The deprecated button text and style props remain supported when their `submit` equivalents are omitted. If both versions of a text or style prop are provided, the `submit` prop takes precedence. If both `onAccept` and `onSubmit` are provided, only `onSubmit` is called.

The `children` prop is retained for compatibility but is not rendered by the current picker layout.

### Search behavior

Search is optional and appears when search is enabled and exactly one non-empty column is active. Matching ignores case and accents: an exact match against an item's `value` is preferred, otherwise a partial match against its `label` is selected. If the query has no match, the latest matching selection is kept. Clearing the query also keeps the current selection, and the clear button can be used without dismissing the keyboard.

The search field allows up to 30 characters by default. Set `searchMaxLength` to a positive integer to choose another limit, or to `null` to allow queries of any length. Other values, including zero, negative numbers, and decimals, are rejected.

`onSearchFocus` and `onSearchBlur` run when the search field receives or loses focus, but only when the search bar is actually rendered. If either callback is defined without an active single-column search bar, it has no effect.

All configurable border-radius props default to `10`. `actionButtonsBorderRadius` applies to action buttons displayed below or alongside the modal. The modal and its integrated buttons keep the shape defined by `modalBorderRadius`.

### Localization

`locale` selects the built-in button labels and search placeholder. Explicit `submitButtonText`, `cancelButtonText`, or `searchPlaceholder` values take precedence.

#### Available built-in languages

<!-- markdownlint-disable MD033 -->
<table>
  <tbody>
    <tr>
      <td>Arabic (`ar`)<br />Chinese (`zh`)<br />Czech (`cs`)<br />Danish (`da`)<br />Dutch (`nl`)<br />English (`en`)</td>
      <td>Finnish (`fi`)<br />French (`fr`)<br />German (`de`)<br />Greek (`el`)<br />Hebrew (`he`)<br />Hindi (`hi`)</td>
      <td>Hungarian (`hu`)<br />Indonesian (`id`)<br />Italian (`it`)<br />Japanese (`ja`)<br />Korean (`ko`)<br />Norwegian (`nb`)</td>
      <td>Norwegian Nynorsk (`nn`)<br />Polish (`pl`)<br />Portuguese (`pt`)<br />Romanian (`ro`)<br />Russian (`ru`)<br />Slovak (`sk`)</td>
      <td>Spanish (`es`)<br />Swedish (`sv`)<br />Thai (`th`)<br />Turkish (`tr`)<br />Ukrainian (`uk`)<br />Vietnamese (`vi`)</td>
    </tr>
  </tbody>
</table>
<!-- markdownlint-enable MD033 -->

Norwegian Nynorsk (`nn`) is detected automatically and uses the Norwegian (`nb`) translation. To select Norwegian explicitly with `locale`, use `nb`.

The built-in locales are defaults, not a limitation. If your app already uses another language or an i18n library, pass its translated values directly through `submitButtonText`, `cancelButtonText`, and `searchPlaceholder`. To override automatic locale selection, set `locale="es"` on the picker.

## Tests and coverage

Run the unit tests with `pnpm test`. Run them with coverage using `pnpm test:coverage`; this writes an LCOV report to `coverage/lcov.info`. Coverage includes all executable code under `src` and enforces 100% statements, branches, functions, and lines; type-only declarations are excluded because they produce no runtime code. CI runs formatting checks, type checking, linting, and tests with coverage on every push and pull request. It uploads the LCOV report to Codecov on pushes and same-repository pull requests; fork pull requests skip the upload. To require these checks before merging, protect the `main` branch and require the `validate` status check.

### Theme and custom color schemes

`theme` selects the palette mode. If omitted, the picker follows the device's light or dark setting; `"auto"` does the same explicitly. In `customColorScheme`, include only the colors to change; other colors keep their built-in values. The optional `divider` color controls separator lines, defaults to `border`, and accepts `"transparent"`.

Use the `light` and `dark` entries to customize each mode independently. To share brand colors across modes, define a named theme (for example, `"brand"`) and select it with `theme`. Named theme colors override matching colors in the active light or dark palette.

See the [changelog](https://github.com/iamRio/react-native-multicolumn-modal-picker/blob/main/CHANGELOG.md) for release notes and version history.

## Feedback

Please open an [issue](https://github.com/iamRio/react-native-multicolumn-modal-picker/issues) or join the [discussion](https://github.com/iamRio/react-native-multicolumn-modal-picker/discussions/1).

For contribution guidance, see [CONTRIBUTING.md](https://github.com/iamRio/react-native-multicolumn-modal-picker/blob/main/CONTRIBUTING.md)
and the project's [Code of Conduct](https://github.com/iamRio/react-native-multicolumn-modal-picker/blob/main/CODE_OF_CONDUCT.md).

## Author

**Marcos Del Río** · [support@getfores.com](mailto:support@getfores.com)

## License

MIT. See [LICENSE](https://github.com/iamRio/react-native-multicolumn-modal-picker/blob/main/LICENSE)

## Support

If you find this package useful:

- ⭐ [Star it on GitHub](https://github.com/iamRio/react-native-multicolumn-modal-picker)
- ❤️ [Support development on Patreon](https://www.patreon.com/rio_fores)
- ☕ [Support development on Ko-fi](https://ko-fi.com/rio_fores)

### Hall of Fame & Backer Credits 🏆

_Backers at US$10/month or more will be recognized here with their chosen name and link._
_(Special thanks to our early supporters)._
