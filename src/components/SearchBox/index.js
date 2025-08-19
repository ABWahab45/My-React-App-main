import {IoSearch} from "react-icons/io5";

const SearchBox = () =>{
    return(
        <div className="searchBox position-relative d-flex align-items-center">
            <IoSearch className = "me-2" />
            <input type="text" placeholder="Search Here...."></input>
        </div>
    );
}

export default SearchBox;