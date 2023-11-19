"use client";

export default function RootError(props: {error: Error}) {
  return (
    <div>{props.error.message}</div>
  );
}
