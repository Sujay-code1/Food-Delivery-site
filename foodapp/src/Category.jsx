import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { GiMeal } from "react-icons/gi";
import { FaPizzaSlice } from "react-icons/fa";
import { GiHamburger } from "react-icons/gi";

 const Categories = [
    {
        id:1,
        name:"All",
        icon:<TiThSmall  className="h-[60px] w-[60px] text-orange-400"/>
    },

      {
        id:2,
        name:"breakfast",
        icon:<MdOutlineFreeBreakfast   className="h-[60px] w-[60px] text-orange-400"/>
    },
      {
        id:3,
        name:"soups",
        icon:<TbSoup   className="h-[60px] w-[60px] text-orange-400"/>
    },

      {
        id:4,
        name:"pasta",
        icon:<CiBowlNoodles   className="h-[60px] w-[60px] text-orange-400"/>
    },

      {
        id:5,
        name:"maincourse",
        icon:<GiMeal  className="h-[60px] w-[60px] text-orange-400"/>
    },

      {
        id:6,
        name:"pizza",
        icon:<FaPizzaSlice  className="h-[60px] w-[60px] text-orange-400"/>
    },

      {
        id:7,
        name:"burger",
        icon:<GiHamburger className="h-[60px] w-[60px] text-orange-400"/>
    }
]

export default Categories;