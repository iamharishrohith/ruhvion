"use client";

/** On the text pages: go back to the 3D building. */
export function ShowBuilding() {
  return (
    <button
      className="b"
      onClick={() => {
        try {
          localStorage.removeItem("plain");
        } catch {}
        location.reload();
      }}
    >
      Show the 3D building
    </button>
  );
}
