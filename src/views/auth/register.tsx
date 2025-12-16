// import FC from react
// import type { FC } from 'react';
import { type FC,useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { useRegister } from "../../hooks/useRegister";
import { isAxiosError } from "axios";
interface ValidationErrors {
    [key: string]:string;
}
interface ErrorResponse {
    errors: ValidationErrors;
}

const Register: FC = () => {
    const navigate = useNavigate()
    const {mutate, isPending} = useRegister()

    const [name, setName] = useState<string>('');
    const [username, setUsername] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const [errors, setErrors] = useState<ValidationErrors>({});
    const handleRegister = async (e:FormEvent) => {
        e.preventDefault()
        mutate({
            name,
            username,
            email,
            password
        },{
            onSuccess:()=>{
                navigate('/login')
            },
            onError: (error) => {
                if (isAxiosError<ErrorResponse>(error)) {
                    console.log(error)
                    if (error.response?.data?.errors) {
                        setErrors(error.response.data.errors);
                    }
                }
            }
        })
    }
    return (
        <div className="row justify-content-center">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card border-0 rounded-4 shadow-sm">
                        <div className="card-body">
                            <h4 className='fw-bold text-center'>REGISTER</h4>
                            <hr />
                            <form onSubmit={handleRegister}>
                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <div className="form-group">
                                            <label className="mb-1 fw-bold">Full Name</label>
                                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-control"
                                                placeholder="Full Name" />
                                            {errors.name && <div className="alert alert-danger mt-2 rounded-4">{errors.name}</div>}
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="form-group">
                                            <label className="mb-1 fw-bold">Username</label>
                                            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="form-control"
                                                placeholder="Username" />
                                            {errors.username && <div className="alert alert-danger mt-2 rounded-4">{errors.username}</div>}
                                        </div>
                                    </div>
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <div className="form-group">
                                            <label className="mb-1 fw-bold">Email address</label>
                                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control"
                                                placeholder="Email Address" />
                                            {errors.email && <div className="alert alert-danger mt-2 rounded-4">{errors.email}</div>}
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="form-group">
                                            <label className="mb-1 fw-bold">Password</label>
                                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control"
                                                placeholder="Password" />
                                            {errors.password && <div className="alert alert-danger mt-2 rounded-4">{errors.password}</div>}
                                        </div>
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary w-100 rounded-4" disabled={isPending}>
                                    {isPending ? 'Loading...' : 'REGISTER'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default Register;
