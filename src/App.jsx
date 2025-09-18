import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import Deshbord from "./pages/deshbord";
import pageSlice from "./features/buttonsSlice";
import categorySlice from "./features/categorySlice";
import dataSlice, { setData } from "./features/dataSlice";
import sortBySlice from "./features/sortBySlice";
// Redux setup
function App({data}) {
  const myStore = configureStore({
    reducer: {
      pageSlice,
      categorySlice,
      dataSlice,
      sortBySlice
    },
  });

  return (
    <Provider store={myStore}>
      <Deshbord data={data}  />
    </Provider>
  );
}

export default App;



