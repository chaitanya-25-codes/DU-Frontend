import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TextArea from "../textArea";
import type { FormData } from "../../zod_schema/Schema";

const Wrapper = () => {
  const [data, setData] = React.useState<Partial<FormData>>({});
  return <TextArea data={data} setData={setData} />;
};

describe("UserInputDetails Component", () => {
  it("renders input field and handles user input", async () => {
    render(<Wrapper />);

    const textArea = screen.getByPlaceholderText(
      "Enter additional details..."
    ) as HTMLTextAreaElement;

    const userInput = "This is a test description.";
    await userEvent.type(textArea, userInput);

    expect(textArea.value).toBe(userInput);
  });
});
