import { render, screen } from '@testing-library/react';
import Badge from "./badge";

describe("Badge", () => {
  it("should render", () => {
    render(<Badge>Test</Badge>);
    const badge = screen.getByText("Test");
    expect(badge).toBeInTheDocument();
  });
});