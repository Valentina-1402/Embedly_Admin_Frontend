import { Link } from 'react-router-dom';

const AccessError = () => {
    return (
        <main className="text-center h-screen flex items-center justify-center">
            <div className="container mx-auto">
                <h3 className="text-2xl font-light mb-2 text-red-500">Access Denied</h3>
                <h1 className="text-4xl font-light mb-8">You are not authorized to access this Dashboard</h1>
                <p className="text-red-500 font-semibold mb-4">Kindly contact admin</p>
                <Link
                    to="/"
                    className="border-none mt-8 px-4 py-2 bg-red-500 text-white text-lg font-semibold rounded text-capitalize"
                >
                    Back home
                </Link>
            </div>
        </main>
    );
};

export default AccessError;
