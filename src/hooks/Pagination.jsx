import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setData } from "../features/dataSlice";

  const SERVER_URL = import.meta.env.VITE_SERVER_URL;
 
const Pagination = () => {
 
const hndhleNumPage = () =>{
  return 0 ; 
}

    // User selection data from Redux

    const dispatch = useDispatch();
    const page = useSelector((myStore) => myStore.pageSlice.numPage);
    const category = useSelector((myStore) => myStore.categorySlice.category);
    const sortBy = useSelector((myStore) => myStore.sortBySlice.sortBy);
    console.log(sortBy)


    useEffect(() => {
        const fetchData = async () => {

            try {
               
                const response = await axios.get(`${SERVER_URL}/api/images`, {
                    params: {
                        page: page,
                        category: category,
                        sortBy: sortBy,
                    },
                });
                
                dispatch(setData(response.data.hits));
                console.log("Data fetched from Node.js server successfully." , response.data.hits);
            } catch (error) {
                console.error("Failed to fetch data from Node.js server:", error);
                dispatch(setData([]));
            }
        };

        fetchData();
       // Listening for changes in the Redux state
    }, [page, category, sortBy , dispatch]);

    return <></>; 
};

export default Pagination;




