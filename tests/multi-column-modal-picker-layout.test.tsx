import * as ReactNative from "react-native";
import { StyleSheet } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Platform } from "react-native";
import { pickerTokens } from "../src/constants/tokens";
import type { WebGlobal } from "../src/types";
import { getModalInstances, pickerElement, renderPicker } from "./test-utils";

const landscapeMetrics = {
  frame: { x: 0, y: 0, width: 844, height: 390 },
  insets: { top: 20, right: 12, bottom: 30, left: 8 },
};

const mockWindowDimensions = (width: number, height: number, fontScale = 1) => {
  const dimensions = { width, height, scale: 1, fontScale };
  jest
    .spyOn(ReactNative.Dimensions, "get")
    .mockImplementation(() => dimensions);
};

const completedAnimation = (): ReactNative.Animated.CompositeAnimation => ({
  start: (callback) => callback?.({ finished: true }),
  stop: jest.fn(),
  reset: jest.fn(),
});

describe("MultiColumnModalPicker responsive layout", () => {
  beforeEach(() => {
    jest
      .spyOn(ReactNative.Animated, "timing")
      .mockReturnValue(completedAnimation());
    jest
      .spyOn(ReactNative.Animated, "parallel")
      .mockReturnValue(completedAnimation());
  });

  afterEach(() => {
    jest.restoreAllMocks();
    Object.defineProperty(Platform, "OS", { configurable: true, value: "ios" });
    delete (globalThis as WebGlobal).window;
  });

  it("renders landscape search, right-side info, custom padding, and focus callbacks", async () => {
    mockWindowDimensions(844, 390, 2);
    const onSearchFocus = jest.fn();
    const onSearchBlur = jest.fn();
    const result = await renderPicker(
      {
        enableSearch: true,
        actionButtonsPosition: "bottom",
        rightInfo: "$12 / month",
        horizontalPadding: 16,
        onSearchFocus,
        onSearchBlur,
      },
      landscapeMetrics,
    );

    expect(screen.getByText("$12 / month")).toBeTruthy();
    await fireEvent(screen.getByLabelText("Search options"), "focus");
    await fireEvent(screen.getByLabelText("Search options"), "blur");
    expect(onSearchFocus).toHaveBeenCalledTimes(1);
    expect(onSearchBlur).toHaveBeenCalledTimes(1);
    expect(
      result.container.queryAll(
        ({ props }) =>
          Array.isArray(props.style) &&
          props.style.some(
            (style) =>
              typeof style === "object" &&
              style !== null &&
              "minWidth" in style &&
              style.minWidth === 16,
          ),
      ),
    ).toHaveLength(1);
  });

  it("uses the landscape minimums when available height is constrained", async () => {
    mockWindowDimensions(844, 200);
    await renderPicker(
      {
        actionButtonsPosition: "bottom",
        title: "Short screen",
      },
      {
        frame: { x: 0, y: 0, width: 844, height: 200 },
        insets: { top: 0, right: 0, bottom: 24, left: 0 },
      },
    );

    expect(screen.getByText("Short screen")).toBeTruthy();
    expect(screen.getByLabelText("Column 1")).toBeTruthy();
  });

  it("uses the landscape portrait fallback action height for very short windows", async () => {
    mockWindowDimensions(844, 120);
    await renderPicker(
      { actionButtonsPosition: "bottom" },
      {
        frame: { x: 0, y: 0, width: 844, height: 120 },
        insets: { top: 0, right: 0, bottom: 0, left: 0 },
      },
    );

    expect(screen.getAllByLabelText("Accept")).toHaveLength(1);
  });

  it("applies the safe-area bottom inset on a narrow portrait screen", async () => {
    mockWindowDimensions(390, 844);
    const result = await renderPicker(
      { actionButtonsPosition: "bottom" },
      {
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 0, right: 0, bottom: 34, left: 0 },
      },
    );

    expect(
      result.container.queryAll(
        ({ props }) => StyleSheet.flatten(props.style)?.paddingBottom === 34,
      ),
    ).toHaveLength(1);
  });

  it("adds bottom spacing inside the modal only when top actions are shown", async () => {
    const topResult = await renderPicker({ actionButtonsPosition: "top" });
    const [topModal] = getModalInstances(topResult.root);
    const topPickerWrapper = topModal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.shadowRadius !== undefined,
    )[0];

    expect(
      StyleSheet.flatten(topPickerWrapper?.props.style)?.paddingBottom,
    ).toBe(pickerTokens.spacing.lg);

    const bottomInlineResult = await renderPicker({
      actionButtonsPosition: "bottomInline",
    });
    const [bottomInlineModal] = getModalInstances(bottomInlineResult.root);
    const bottomInlinePickerWrapper = bottomInlineModal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.shadowRadius !== undefined,
    )[0];

    expect(
      StyleSheet.flatten(bottomInlinePickerWrapper?.props.style)?.paddingBottom,
    ).toBe(0);
  });

  it("reserves top-action bottom spacing in constrained landscape height", async () => {
    mockWindowDimensions(844, 240);
    const result = await renderPicker(
      { actionButtonsPosition: "top" },
      {
        frame: { x: 0, y: 0, width: 844, height: 240 },
        insets: { top: 10, right: 0, bottom: 10, left: 0 },
      },
    );
    const [modal] = getModalInstances(result.root);
    const pickerRow = modal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.height === 144,
    )[0];

    expect(pickerRow).toBeTruthy();
  });

  it("renders bottom inline actions below the picker with a themed separator", async () => {
    const result = await renderPicker({
      actionButtonsPosition: "bottomInline",
      title: "Choose an option",
      cancelButtonText: "Keep current",
      submitButtonText: "Choose destination",
      theme: "light",
      customColorScheme: {
        light: { border: "#444444", divider: "#8A6A9E" },
      },
    });
    const [modal] = getModalInstances(result.root);
    const actionRow = modal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.borderTopWidth ===
          StyleSheet.hairlineWidth,
    )[0];
    const titleDivider = modal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.borderBottomWidth ===
          StyleSheet.hairlineWidth,
    )[0];
    const pickerRow = modal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.height === 216,
    )[0];
    const cancelButton = screen
      .getAllByLabelText("Keep current")
      .find((instance) => StyleSheet.flatten(instance.props.style)?.flex === 1);
    const submitButton = screen
      .getAllByLabelText("Choose destination")
      .find((instance) => StyleSheet.flatten(instance.props.style)?.flex === 1);

    expect(actionRow).toBeTruthy();
    expect(StyleSheet.flatten(actionRow.props.style)?.borderTopColor).toBe(
      "#8A6A9E",
    );
    expect(
      StyleSheet.flatten(titleDivider.props.style)?.borderBottomColor,
    ).toBe("#8A6A9E");
    expect(modal.queryAll(() => true).indexOf(actionRow)).toBeGreaterThan(
      modal.queryAll(() => true).indexOf(pickerRow),
    );
    expect(StyleSheet.flatten(cancelButton?.props.style)?.flex).toBe(1);
    expect(submitButton).toBeTruthy();
    expect(StyleSheet.flatten(submitButton?.props.style)?.flex).toBe(1);
  });

  it.each([
    ["cancel", false, true],
    ["submit", true, false],
  ] as const)(
    "keeps the bottom inline action row when the %s action is hidden",
    async (hiddenAction, showCancelButton, showSubmitButton) => {
      const result = await renderPicker({
        actionButtonsPosition: "bottomInline",
        cancelButtonText: "Keep current",
        submitButtonText: "Choose destination",
        showCancelButton,
        showSubmitButton,
      });
      const [modal] = getModalInstances(result.root);

      expect(
        modal.queryAll(
          (instance) =>
            instance.type === "View" &&
            StyleSheet.flatten(instance.props.style)?.borderTopWidth ===
              StyleSheet.hairlineWidth,
        ),
      ).toHaveLength(1);
      const hiddenLabel =
        hiddenAction === "cancel" ? "Keep current" : "Choose destination";
      const visibleLabel =
        hiddenAction === "cancel" ? "Choose destination" : "Keep current";
      expect(
        modal.queryAll(
          (instance) =>
            instance.props.accessibilityLabel === hiddenLabel &&
            StyleSheet.flatten(instance.props.style)?.flex === 1,
        ),
      ).toHaveLength(0);
      expect(
        modal.queryAll(
          (instance) =>
            instance.props.accessibilityLabel === visibleLabel &&
            StyleSheet.flatten(instance.props.style)?.flex === 1,
        ),
      ).toHaveLength(1);
    },
  );

  it("uses a transparent divider for top and bottom submit separators", async () => {
    const topResult = await renderPicker({
      actionButtonsPosition: "top",
      title: "Choose an option",
      customColorScheme: {
        light: { border: "#444444", divider: "transparent" },
      },
    });
    const [topModal] = getModalInstances(topResult.root);
    const topSeparators = topModal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.borderBottomWidth ===
          StyleSheet.hairlineWidth,
    );

    expect(topSeparators).toHaveLength(2);
    expect(
      topSeparators.map(
        (separator) =>
          StyleSheet.flatten(separator.props.style)?.borderBottomColor,
      ),
    ).toEqual(["transparent", "transparent"]);

    const bottomResult = await renderPicker({
      actionButtonsPosition: "bottom",
      customColorScheme: {
        light: { border: "#444444", divider: "transparent" },
      },
    });
    const [bottomModal] = getModalInstances(bottomResult.root);
    const submitSeparator = bottomModal.queryAll(
      (instance) =>
        StyleSheet.flatten(instance.props.style)?.borderTopWidth ===
        StyleSheet.hairlineWidth,
    )[0];

    expect(
      StyleSheet.flatten(submitSeparator.props.style)?.borderTopColor,
    ).toBe("transparent");
  });

  it("uses explicit navigation visibility and supports legacy column props", async () => {
    const result = await renderPicker({
      columns: undefined,
      column1: [{ label: "Legacy", value: "legacy" }],
      selectedValue1: "legacy",
      showColumnNavigationButtons: [true, false, undefined],
      horizontalPadding: 24,
    });

    expect(screen.getByLabelText("Column 1")).toBeTruthy();
    expect(screen.getByLabelText("Next option in column 1")).toBeTruthy();
    expect(screen.queryByLabelText("Next option in column 2")).toBeNull();
    expect(
      result.container.queryAll(
        ({ props }) =>
          Array.isArray(props.style) &&
          props.style.some(
            (style) =>
              typeof style === "object" &&
              style !== null &&
              "minWidth" in style &&
              style.minWidth === 24,
          ),
      ),
    ).toHaveLength(1);
  });

  it("accepts a boolean navigation visibility override", async () => {
    await renderPicker({ showColumnNavigationButtons: true });

    expect(screen.getByLabelText("Next option in column 1")).toBeTruthy();
  });

  it("hides navigation buttons when the boolean override is false", async () => {
    await renderPicker({ showColumnNavigationButtons: false });

    expect(screen.queryByLabelText("Next option in column 1")).toBeNull();
  });

  it("renders without columns and supports the legacy horizontal-padding alias", async () => {
    await renderPicker({ columns: undefined, hPadding: 12 });

    expect(screen.queryByLabelText("Column 1")).toBeNull();
  });

  it("does not render right-side info when multiple columns are active", async () => {
    await renderPicker({
      columns: [
        [{ label: "One", value: "one" }],
        [{ label: "Two", value: "two" }],
      ],
      rightInfo: "Multiple columns",
    });

    expect(screen.queryByText("Multiple columns")).toBeNull();
  });

  it("supports web without matchMedia", async () => {
    Object.defineProperty(Platform, "OS", { configurable: true, value: "web" });
    Object.defineProperty(globalThis, "window", {
      configurable: true,
      value: {},
    });

    await renderPicker();

    expect(screen.getByLabelText("Accept")).toBeTruthy();
  });

  it("clears search state when the controlled modal becomes hidden", async () => {
    const props = { enableSearch: true };
    const result = await renderPicker(props);
    await fireEvent.changeText(
      screen.getByLabelText("Search options"),
      "basic",
    );

    await result.rerender(pickerElement({ ...props, visible: false }));

    expect(screen.queryByLabelText("Search options")).toBeNull();
    await result.rerender(pickerElement({ ...props, visible: true }));

    expect(screen.getByDisplayValue("")).toBeTruthy();
  });

  it("uses one native modal for the centered picker and backdrop", async () => {
    const result = await renderPicker({ modalPosition: "center" });

    expect(getModalInstances(result.root)).toHaveLength(1);
  });

  it("shows the separate overlay and picker modals together", async () => {
    const result = await render(pickerElement({ modalPosition: "bottom" }));
    const modals = getModalInstances(result.root);
    const [overlayModal, pickerModal] = modals;

    expect(modals).toHaveLength(2);
    expect(overlayModal?.props.visible).toBe(true);
    expect(pickerModal?.props.visible).toBe(true);
  });

  it("does not start an overlay animation when initially hidden", async () => {
    const timingSpy = jest
      .spyOn(ReactNative.Animated, "timing")
      .mockReturnValue(completedAnimation());
    const result = await renderPicker({
      visible: false,
      modalPosition: "bottom",
    });

    expect(timingSpy).not.toHaveBeenCalled();
    expect(getModalInstances(result.root)).toHaveLength(0);
  });

  it("handles overlay close requests only while the picker is visible", async () => {
    const onCancel = jest.fn();
    const onClose = jest.fn();
    const result = await renderPicker({
      modalPosition: "bottom",
      onCancel,
      onClose,
    });
    const [overlayModal] = getModalInstances(result.root);
    const requestClose = overlayModal?.props.onRequestClose;
    if (typeof requestClose !== "function") {
      throw new Error("Overlay modal close handler was not rendered.");
    }

    await fireEvent(overlayModal, "requestClose");

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);

    await result.rerender(
      pickerElement({
        visible: false,
        modalPosition: "bottom",
        onCancel,
        onClose,
      }),
    );
    requestClose();

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ignores stale overlay show events after hiding or centering the picker", async () => {
    const result = await renderPicker({ modalPosition: "bottom" });
    const [overlayModal] = getModalInstances(result.root);
    const showOverlay = overlayModal?.props.onShow;
    if (typeof showOverlay !== "function") {
      throw new Error("Overlay modal show handler was not rendered.");
    }

    await result.rerender(
      pickerElement({ visible: false, modalPosition: "bottom" }),
    );
    showOverlay();

    expect(getModalInstances(result.root)).toHaveLength(0);

    await result.rerender(
      pickerElement({ visible: true, modalPosition: "center" }),
    );
    showOverlay();

    expect(getModalInstances(result.root)).toHaveLength(1);
  });

  it("uses slide and fades the backdrop", async () => {
    const timingSpy = jest
      .spyOn(ReactNative.Animated, "timing")
      .mockReturnValue(completedAnimation());
    const result = await renderPicker({ modalPosition: "bottom" });
    const [overlayModal, modal] = getModalInstances(result.root);
    const backdrop = overlayModal?.queryAll(
      (instance) =>
        instance.type === "View" &&
        instance.props.pointerEvents === "none" &&
        StyleSheet.flatten(instance.props.style).position === "absolute",
    )[0];

    expect(overlayModal?.props.animationType).toBe("none");
    expect(modal).toBeTruthy();
    expect(modal.props.animationType).toBe("slide");
    expect(backdrop).toBeTruthy();
    expect(timingSpy.mock.calls.map(([, config]) => config.toValue)).toEqual([
      1,
    ]);

    await result.rerender(
      pickerElement({ visible: false, modalPosition: "bottom" }),
    );

    expect(timingSpy.mock.calls.map(([, config]) => config.toValue)).toEqual([
      1, 0,
    ]);
    expect(getModalInstances(result.root)).toHaveLength(0);
  });

  it("keeps the picker fade independent from the overlay fade", async () => {
    const timingSpy = jest
      .spyOn(ReactNative.Animated, "timing")
      .mockReturnValue(completedAnimation());
    const result = await renderPicker({
      modalPosition: "bottom",
      modalAnimationType: "fade",
    });
    const [overlayModal, modal] = getModalInstances(result.root);

    expect(overlayModal?.props.animationType).toBe("none");
    expect(modal?.props.animationType).toBe("fade");
    expect(timingSpy.mock.calls.map(([, config]) => config.toValue)).toEqual([
      1,
    ]);

    await result.rerender(
      pickerElement({
        visible: false,
        modalPosition: "bottom",
        modalAnimationType: "fade",
      }),
    );

    expect(timingSpy.mock.calls.map(([, config]) => config.toValue)).toEqual([
      1, 0,
    ]);
  });

  it("uses fade for a centered picker and fades the native backdrop", async () => {
    const timingSpy = jest
      .spyOn(ReactNative.Animated, "timing")
      .mockReturnValue(completedAnimation());
    const result = await renderPicker({
      modalPosition: "center",
      modalAnimationType: "slide",
    });
    const [modal] = getModalInstances(result.root);

    expect(modal?.props.animationType).toBe("fade");
    expect(timingSpy).not.toHaveBeenCalled();

    await result.rerender(
      pickerElement({
        visible: false,
        modalPosition: "center",
        modalAnimationType: "slide",
      }),
    );

    expect(timingSpy).not.toHaveBeenCalled();
  });

  it("fades the overlay even when picker animation is none", async () => {
    const timingSpy = jest
      .spyOn(ReactNative.Animated, "timing")
      .mockReturnValue(completedAnimation());
    const result = await renderPicker({
      modalPosition: "bottom",
      modalAnimationType: "none",
    });
    const [overlayModal, modal] = getModalInstances(result.root);

    expect(overlayModal?.props.animationType).toBe("none");
    expect(modal?.props.animationType).toBe("none");
    expect(timingSpy.mock.calls.map(([, config]) => config.toValue)).toEqual([
      1,
    ]);

    await result.rerender(
      pickerElement({
        visible: false,
        modalPosition: "bottom",
        modalAnimationType: "none",
      }),
    );

    expect(timingSpy.mock.calls.map(([, config]) => config.toValue)).toEqual([
      1, 0,
    ]);
    expect(getModalInstances(result.root)).toHaveLength(0);
  });

  it.each([
    ["bottom", "flex-end"],
    ["center", "center"],
    ["top", "flex-start"],
  ] as const)(
    "positions the picker at %s",
    async (modalPosition, justifyContent) => {
      const result = await renderPicker({ modalPosition });
      const modals = getModalInstances(result.root);
      const modal = modals[modals.length - 1];
      expect(modals).toHaveLength(modalPosition === "center" ? 1 : 2);
      const positionedContainer = modal.queryAll(
        (instance) =>
          instance.type === "View" &&
          StyleSheet.flatten(instance.props.style)?.justifyContent ===
            justifyContent,
      )[0];

      expect(positionedContainer).toBeTruthy();
    },
  );

  it("keeps the picker below the top safe area without inset on the overlay", async () => {
    mockWindowDimensions(390, 844);
    const result = await renderPicker(
      { modalPosition: "top" },
      {
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 59, right: 0, bottom: 34, left: 0 },
      },
    );
    const modals = getModalInstances(result.root);
    const pickerModal = modals[modals.length - 1];
    const pickerContainer = pickerModal.queryAll(
      (instance) =>
        instance.type === "View" &&
        StyleSheet.flatten(instance.props.style)?.justifyContent ===
          "flex-start",
    )[0];
    expect(StyleSheet.flatten(pickerContainer.props.style)?.paddingTop).toBe(
      59,
    );
  });

  it("preserves centered positioning on wide layouts unless overridden", async () => {
    mockWindowDimensions(844, 390, 1);
    const defaultResult = await renderPicker({}, landscapeMetrics);
    const [defaultModal] = getModalInstances(defaultResult.root);

    expect(
      defaultModal.queryAll(
        (instance) =>
          instance.type === "View" &&
          StyleSheet.flatten(instance.props.style)?.justifyContent === "center",
      ),
    ).not.toHaveLength(0);

    await defaultResult.unmount();
    const bottomResult = await renderPicker(
      { modalPosition: "bottom" },
      landscapeMetrics,
    );
    const [bottomModal] = getModalInstances(bottomResult.root);

    expect(
      bottomModal.queryAll(
        (instance) =>
          instance.type === "View" &&
          StyleSheet.flatten(instance.props.style)?.justifyContent ===
            "flex-end",
      ),
    ).not.toHaveLength(0);
  });
});
