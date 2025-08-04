import error from "../../public/404/404.gif"
const ErrorPage = () => {
    return (
        <div>
            <img className="w-screen h-screen" src={error} alt="" />
        </div>
    );
};

export default ErrorPage;