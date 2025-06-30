import React from "react";
import { createRoot } from "react-dom/client";
import ProductTypeList from "./ProductTypeList";
import "./App.css";

const { typeId, typeName } = window.typeInfo;

const root = createRoot(document.getElementById("root"));
root.render(<ProductTypeList tipeId={tipeId} tipeName={tipeName} />);
