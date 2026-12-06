"use client";

import { useState } from "react";
import { Pagination } from "@/components/jk/pagination";

export const PaginationSmall = () => {
	const [page, setPage] = useState(1);
	return <Pagination page={page} pageCount={5} onPageChange={setPage} />;
};
