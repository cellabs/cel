import { forwardRef } from "react";
import { buttonVariants } from "./button.styles";
import { cn } from "@/components/lib/utils";

const Button = forwardRef(
    ({ className, variant, size, leftIcon, rightIcon, children, ...props }, ref) => {
        return <button
            className={cn(buttonVariants({ variant, size }), className)}
            ref={ref}
            {...props}
        >
            {leftIcon}
            {children}
            {rightIcon}
        </button>
    }
)

Button.displayName = "Button";

export default Button;
