import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useContext } from "react";
import InputContext from "./Context";

export default function InputField({
  label,
  placeholder,
  type = "text",
  maxWidth = "sm",
  name,
}) {
  const { state, dispatch } = useContext(InputContext);
  return (
    <div
      className="grid w-full items-center gap-2"
      style={{ maxWidth: maxWidth }}
    >
      <Label htmlFor={label.toLowerCase()}>{label}</Label>
      <Input
        type={type}
        placeholder={placeholder}
        name={name}
        value={state?.[name] || ""}
        onChange={(e) =>
          dispatch({
            type: `SET_${name.toUpperCase()}`,
            payload: e.target.value,
          })
        }
      />
    </div>
  );
}
