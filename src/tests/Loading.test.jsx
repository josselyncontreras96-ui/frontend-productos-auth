import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Loading from "../components/ui/Loading";

describe("Loading", () => {
  it("muestra un texto", () => {
    render(<Loading text="Guardando" />);
    expect(screen.getByText("Guardando")).toBeInTheDocument();
  });
});