import { render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { renderPicker } from "./test-utils";

describe("React Native component rendering", () => {
  it("renders accessible text", async () => {
    await render(<Text>Ready</Text>);

    expect(screen.getByText("Ready")).toBeTruthy();
  });

  it("renders the public picker API with localized action controls", async () => {
    await renderPicker({
      actionButtonsPosition: "top",
      title: "Choose a plan",
      locale: "en",
    });

    expect(screen.getByText("Choose a plan")).toBeTruthy();
    expect(screen.getAllByLabelText("Accept")[0]).toBeTruthy();
    expect(screen.getAllByLabelText("Cancel")[1]).toBeTruthy();
    expect(screen.getByLabelText("Column 1")).toBeTruthy();
  });

  it("renders titles above their corresponding non-empty columns", async () => {
    await renderPicker({
      columns: [
        [{ label: "Basic", value: "basic" }],
        [],
        [{ label: "Monthly", value: "monthly" }],
      ],
      columnTitles: ["Plan", "Unused", "Billing cycle"],
      horizontalPadding: 16,
    });

    expect(screen.getByText("Plan")).toBeTruthy();
    expect(screen.getByText("Billing cycle")).toBeTruthy();
    expect(screen.queryByText("Unused")).toBeNull();
  });

  it("keeps an untitled column when only some titles are provided", async () => {
    await renderPicker({
      columns: [
        [{ label: "Basic", value: "basic" }],
        [{ label: "Monthly", value: "monthly" }],
      ],
      columnTitles: ["Plan", undefined],
    });

    expect(screen.getByText("Plan")).toBeTruthy();
    expect(screen.getByLabelText("Column 2")).toBeTruthy();
  });
});
