import React, { useEffect, useRef, useState } from 'react';
import { AiOutlineExclamationCircle } from "react-icons/ai";
import Chart from "react-apexcharts"
import { adminInflowByMonth } from '../../features/admin/adminSlice';
import { useDispatch } from 'react-redux';

const TransactionChart = ({ data }) => {
    const chartRef = useRef(null);
    const dispatch = useDispatch()
    const months = data?.data?.map(item => item.month);
    const inflows = data?.data?.map(item => item.inflow);

    const [options, setOptions] = useState({
        xaxis: {
            categories: [
                'JAN', 'FEB', 'MAR', 'APR', 'JUN',
                'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
            ],
            labels: {
                style: {
                    fontFamily: "Inter, sans-serif",
                    cssClass: 'text-xs font-normal fill-gray-500 dark:fill-gray-400'
                }
            }
        },
        yaxis: [
            {
                labels: {
                    formatter: function (value) {
                        return `₦ ${value}`;
                    },
                    style: {
                        fontFamily: "Inter, sans-serif",
                        cssClass: 'text-xs font-normal fill-gray-500 dark:fill-gray-400'
                    },
                    axisBorder: {
                        show: true,
                        color: "#FF1654"
                    }
                },
                seriesName: 'Inflows' // Series name for reference
            }
        ],
        stroke: {
            curve: 'smooth',
            width: 6
        },
        colors: ["#DB353A"]
    });

    const [series, setSeries] = useState([]);

    useEffect(() => {
        // Fetch data from Redux store or any other source
        // For now, I'm assuming you dispatch an action to fetch data
        dispatch(adminInflowByMonth());
    }, [dispatch]);

    // Update chart data whenever 'data' prop changes
    useEffect(() => {
        if (data && data.data) {
            const months = data.data.map(item => item.month);
            const inflows = data.data.map(item => item.inflow);
            setSeries([{ name: 'Inflows', data: inflows }]);
        }
    }, [data]);
    return (
        <div className="md:w-[49%] w-[95%] bg-[#FAFAFA] rounded-2xl shadow-lg dark:bg-gray-800">
            <div className="flex justify-between p-4 md:p-2 pb-0 md:pb-0">
                <div>
                    <div className="flex space-x-3 items-center text-xl font-bold text-gray-900 dark:text-white pb-2">
                        <span>Transactions </span>
                        <span><AiOutlineExclamationCircle /></span>
                    </div>
                    {/* <p className="text-base font-normal text-gray-500 dark:text-gray-400">(Million)</p> */}
                </div>

            </div>
            <Chart
                options={options}
                series={series}
                type="line"
                width="100%"
                height="300"
            />
        </div>
    );
}

export default TransactionChart;
