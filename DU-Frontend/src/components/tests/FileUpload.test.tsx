import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import FileUpload from "../FileUpload";
import type { FormData } from "../../zod_schema/Schema";

describe("FileUpload", () => {
  it("renders FileUpload component and handles file selection", async () => {
    const setData = vi.fn();
    const data: Partial<FormData> = {};

    render(<FileUpload data={data} setData={setData} />);

    const file = new File(["file content"], "testfile.txt", {
      type: "text/plain",
    });

    const input = screen.getByTestId("file_input") as HTMLInputElement;

    await userEvent.upload(input, file);

    expect(input.files).toHaveLength(1);
    expect(input.files?.[0].name).toBe("testfile.txt");

    // Optional
    expect(setData).toHaveBeenCalled();
  });
});