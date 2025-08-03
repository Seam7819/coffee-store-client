import  headerLogo  from '../../public/more/logo1.png'

const Header = () => {
    return (
        <div>
            <h1 className=' flex items-center justify-center text-2xl font-semibold  bg-orange-950'>
              <img className='w-12' src={headerLogo} alt="" /> Espresso Emporium 
            </h1>
        </div>
    );
};

export default Header;