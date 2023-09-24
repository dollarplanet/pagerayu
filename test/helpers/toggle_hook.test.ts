import {useToggle} from "@/helpers/toggle_hook";
import {useState as useStateMock} from "react";

jest.mock("react", () => ({
  ...jest.requireActual("react"),
  useState: jest.fn(),
}));

describe("toggle hook", () => {
  const setState = jest.fn();
  let state = false;

  beforeEach(() => {
    setState.mockImplementation((val: boolean) => {
      state = val;
    });
    (useStateMock as jest.Mock).mockImplementation((init) => {
      state = init;
      return [state, setState];
    });
  });

  test("should false init", () => {
    const {active} = useToggle();

    expect(active).toBe(false);
  });

  test("should true init", () => {
    const {active} = useToggle(true);

    expect(active).toBe(true);
  });

  test("should call setState", () => {
    const {enable, disable} = useToggle();
    enable();
    disable();

    expect(setState).toBeCalledTimes(2);
  });

  test("should true", () => {
    const {enable} = useToggle();
    enable();

    expect(state).toBe(true);
  });

  test("should false", () => {
    const {disable} = useToggle();
    disable();

    expect(state).toBe(false);
  });
});
