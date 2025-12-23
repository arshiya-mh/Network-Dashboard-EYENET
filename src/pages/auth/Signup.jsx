import { Link, useNavigate } from "react-router-dom";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";
import logo from './../../assets/logo.png'
export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    signup({
      name: form.get("name"),
      email: form.get("email"),
      password: form.get("password"),
    });
    navigate("/app");
  };

  return (
    <div dir="rtl" className="min-h-screen grid place-items-center bg-slate-50 dark:bg-slate-950 px-4">
      <Card className="w-full max-w-md p-5">
        <div className="text-3xl text-center font-[lale] flex justify-center" > <img className="w-[50px] h-[50px] -mt-2 ml-2 rounded-full" src={logo} alt="" />  EyeNet </div>
        <div className="text-sm font-[yekan] text-slate-500 dark:text-slate-400 mt-1">
          ثبت نام کنید و یک حساب بسازید سپس وارد شوید
        </div>

        <form className="mt-4 space-y-3 font-[lale]" onSubmit={onSubmit}>
          <div>
            <div className="text-xs font-bold mb-1">نام</div>
            <Input name="name" placeholder="نام و نام خانوادگی" required />
          </div>
          <div>
            <div className="text-xs font-bold mb-1">ایمیل</div>
            <Input name="email" type="email" placeholder="example@mail.com" required />
          </div>
          <div>
            <div className="text-xs font-bold mb-1">رمز عبور</div>
            <Input name="password" type="password" placeholder="••••••••" required />
          </div>

          <Button className="w-full" type="submit">ساخت حساب</Button>
        </form>

        <div className="mt-4 text-sm font-[yekan]">
          قبلاً حساب داشتید؟{" "}
          <Link to="/login" className="font-bold underline">ورود</Link>
        </div>
      </Card>
    </div>
  );
}
