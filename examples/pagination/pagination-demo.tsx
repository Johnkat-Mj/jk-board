"use client";

import { useState } from "react";
import { Pagination } from "@/components/jk/pagination";

export const PaginationDemo = () => {
	const [page, setPage] = useState(6);
	return <Pagination page={page} pageCount={20} onPageChange={setPage} />;
};
