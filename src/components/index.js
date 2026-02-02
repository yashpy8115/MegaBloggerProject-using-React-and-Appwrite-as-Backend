import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import Container from "./container/Container"
import Logo from "./Logo";
import LogoutBtn from "./Header/LogoutBtn";
import RTE from "../components/RTE";
import Signup from "./Signup";
import PostCard from "./PostCard";
import Login from "../components/Login";
import Post from "../pages/Post";
import PostForm from "./post-form/PostForm"
import Protected from "./AuthLayout";
import Button from "./Button"
import Input from "./Input"
import Select from "./Select"


/**
 * Central Export Point
 * This file aggregates all components and exports them from a single location.
 * This allows importing multiple components in other files using a single import statement.
 */
export {
    Header,
    Footer,
    Container,
    Logo,
    LogoutBtn,
    RTE,
    Signup,
    PostCard,
    Login,
    Post,
    PostForm,
    Protected,
    Button,
    Input,
    Select
}