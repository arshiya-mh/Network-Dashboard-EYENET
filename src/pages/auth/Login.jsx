import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import logo from './../../assets/logo.png'
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    login({ email: form.get("email"), password: form.get("password") });
    navigate("/app");
  };

  return (
    <div dir="rtl" className="min-h-screen grid place-items-center bg-slate-50 dark:bg-slate-950 px-4 ">
      <Card className="w-full max-w-md p-5">
        <div className="text-3xl font-[lale] text-center flex justify-center"> <img className="w-[50px] h-[50px] -mt-2 ml-2 rounded-full" src={logo} alt="" /> EyeNet </div>
        <div className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-[yekan]">
          برای ورود اطلاعات را وارد کنید.
        </div>

        <form className="mt-4 space-y-3 font-[lale]" onSubmit={onSubmit}>
          <div>
            <div className="text-x font-[lale] mb-1">ایمیل</div>
            <Input name="email" type="email" placeholder="example@mail.com" required />
          </div>
          <div>
            <div className="text-x font-[lale] mb-1">رمز عبور</div>
            <Input name="password" type="password" placeholder="••••••••" required />
          </div>

          <Button className="w-full font-[lale]" type="submit">ورود به داشبورد</Button>
        </form>

        <div className="mt-4 text-sm font-[yekan]">
          حساب ندارید؟{" "}
          <Link to="/signup" className="font-bold underline">ثبت نام</Link>
        </div>
      </Card>
    </div>
  );
}
