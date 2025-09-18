import React, { useEffect } from "react";
import ControlPanel from "../components/ControlPanel";
import GreedImages from "../components/GreedImages";
import Pagination from "../hooks/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { setData } from "../features/dataSlice";

const Deshbord = (data) => {
  const dispatch = useDispatch();
// Inserting the initial data passed in props into the Redux state
  
  // The useEffect hook to prevent unnecessary re-renders
    useEffect(() => {
      dispatch(setData(data.data));
    },[])
  
  const { hndhleNumPage } = Pagination();
  const page = useSelector((myStore) => myStore.pageSlice.numPage);
  console.log(page);

  return (
    <div className="flex flex-col w-full items-center min-h-screen bg-gray-100  p-8 ">
      <ControlPanel />
      <GreedImages />
    </div>
  );
};

export default Deshbord;
