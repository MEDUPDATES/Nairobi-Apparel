import React from "react";

interface WithNumberInputWrapperProps {
  value?: number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function WithNumberInputWrapper<P extends object>(
  Component: React.ComponentType<P>
) {
  const WrappedComponent: React.FC<P & WithNumberInputWrapperProps> = (
    props
  ) => {
    return <Component {...props} />;
  };

  WrappedComponent.displayName = `WithNumberInputWrapper(${
    Component.displayName || Component.name || "Component"
  })`;

  return WrappedComponent;
}

export default WithNumberInputWrapper;