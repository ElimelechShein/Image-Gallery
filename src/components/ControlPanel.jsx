import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { next, baeck } from "../features/buttonsSlice";
import { setCategory } from "../features/categorySlice";
import { setSortBy } from "../features/sortBySlice";
const ControlPanel = () => {
  const dispatch = useDispatch();
  const page = useSelector((myStore) => myStore.pageSlice.numPage);
  const theCategory = useSelector((myStore) => myStore.categorySlice.category);
  const arrCategory = [
    "technology",
    "people",
    "nature",
    "food",
    "animals",
    "buildings",
  ];
  return (
    <div className="flex justify-between items-center w-full max-w-4xl p-4 mb-8 bg-gray-800 text-white rounded-lg shadow-lg">
      <button
        onClick={() => {
          dispatch(next());
        }}
        className="px-4 py-2 bg-blue-500 rounded-md hover:bg-blue-600 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        next
      </button>

      <div className="flex-grow mx-4">
        <select
          onChange={(event) => {
            dispatch(setSortBy(event.target.value));
          }}
          className="w-full p-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
        >
          <option value="" className="bg-gray-300">
            sort by{" "}
          </option>
          <option value={"date"}>Date</option>
          <option value={"downloads"}>Downloads</option>
        </select>
      </div>

      <div className="flex-grow mx-4">
        <select
          value={theCategory}
          onChange={(event) => {
            dispatch(setCategory(event.target.value));
          }}
          className="w-full p-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
        >
          <option className="bg-gray-300" value="">
            select category
          </option>
          {arrCategory.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={() => {
          dispatch(baeck());
        }}
        disabled={page === 1}
        className="px-4 py-2 bg-blue-500 rounded-md hover:bg-blue-600 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
      >
        prev
      </button>
    </div>
  );
};

export default ControlPanel;
