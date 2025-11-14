import { useState } from 'react';
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";

const useExportToXlsx = () => {
    const [fileType] = useState("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8");
    const [fileExtension] = useState(".xlsx");

    const exportToXlsx = (apiData, fileName) => {
        console.log({ apiData });

        // Ensure apiData is an array of objects
        if (!Array.isArray(apiData)) {
            console.error("apiData is not an array.");
            apiData = [apiData];
        }

        const ws = XLSX.utils.json_to_sheet(apiData);
        const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
        const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
        const data = new Blob([excelBuffer], { type: fileType });
        FileSaver.saveAs(data, fileName + fileExtension);
    };

    return exportToXlsx;
};

export default useExportToXlsx;
