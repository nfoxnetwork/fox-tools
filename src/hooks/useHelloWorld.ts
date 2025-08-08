import { useEffect } from "react";

/**
 * Hello Worldメッセージをコンソールに表示するReactフック
 *
 * @example
 * ```tsx
 * import { useHelloWorld } from '@company/fox-tools';
 *
 * const MyComponent = () => {
 *   useHelloWorld();
 *   return <div>Hello World Hook Example</div>;
 * };
 * ```
 */
export const useHelloWorld = (): void => {
  useEffect(() => {
    console.log("Hello World from fox-tools!");
  }, []);
};
