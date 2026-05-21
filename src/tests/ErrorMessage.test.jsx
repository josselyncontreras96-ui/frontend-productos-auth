import { describe, expect, it} from "vitest";
import { render, screen } from "@testing-library/react";
import ErrorMessage from "../components/ui/ErrorMessage";

describe("ErrorMessage", () => {
    it("muestra un mensaje de error predeterminado", () => {
        render(<ErrorMessage />);
        expect(screen.getByText("Ocurrió un error")).toBeInTheDocument();
    });
});