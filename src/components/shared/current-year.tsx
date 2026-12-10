
"use client";

import { useEffect, useState } from "react";

export default function CurrentYear() {
  const [year, setYear] = useState("");

  useEffect(() => {
    const currentYear = new Intl.DateTimeFormat("en", {
      year: "numeric",
      timeZone: "Asia/Colombo",
    }).format(new Date());

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(currentYear);
  }, []);

  return <span>{year}</span>;
}
