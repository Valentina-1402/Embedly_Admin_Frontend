import { useDispatch, useSelector } from "react-redux";
import { Overview, TopCard, TransactionChart } from "../../components";
import { useEffect } from "react";
import { adminInflowByMonth, adminSummary } from "../../features/admin/adminSlice";

const Dashboard = () => {
  const dispatch = useDispatch()
  const { SummaryData, SummaryStatus, InflowByMonthData, InflowByMonthStatus } = useSelector(
    (store) => store.admin
  );


  useEffect(() => {
    dispatch(adminSummary())
    dispatch(adminInflowByMonth())
  }, [])

  console.log({ SummaryData })
  return (
    <div className="h-[90%] space-y-8">
      {/* Overview */}
      <Overview data={SummaryData} />

      <div className=" md:justify-between flex flex-col md:flex-row justify-center w-full items-center md:h-[50%] space-y-8 md:space-y-0">
        <TransactionChart data={InflowByMonthData} />
        <TopCard />
      </div>
    </div>
  );
};

export default Dashboard;
