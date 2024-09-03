'use client'
import DatePicker, { Calendar as CalendarPackage } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import "react-multi-date-picker/styles/colors/purple.css";
import "react-multi-date-picker/styles/backgrounds/bg-dark.css";
import { useTheme } from "@mui/material";
import Toolbar from "react-multi-date-picker/plugins/toolbar";
import DateObject from "react-date-object";

function MyPlugin() {
  return "my first plugin !";
}

const Calendar = () => {
    const theme = useTheme();
    const palleteMode = theme.palette.mode;


  return (
    <div style={{width:'100%', height:'100%', display:'flex', justifyContent:'center', alignItems:'center',padding:'3px'}} >
        <CalendarPackage
        calendar={persian}
        locale={persian_fa}
        className={`purple ${palleteMode === "dark" ? "bg-dark" : ""}`}
        plugins={[
          <Toolbar position="bottom" />,
        ]}
      />
    </div>
  )
}

export default Calendar