import { useEffect,useState } from "react";
import { supabase } from "./lib/supabase";
export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔥 追加用（ここ新しく追加）
  const [name, setName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [deals, setDeals] = useState<any[]>([]);
  // 🔥 ログイン処理（そのまま）
  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log("login:", data, error);

    if (error) {
      alert("ログイン失敗");
    } else {
      alert("ログイン成功🔥");
    }
  };

  const handleSignup = async () => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  console.log("signup:", data, error);

  if (error) {
    alert("新規登録失敗");
  } else {
    alert("新規登録成功🔥");
  }
};
const handleLogout = async () => {
  await supabase.auth.signOut();
  alert("ログアウトしました");
};

  // 🔥 ここに書く（returnの上）
  const getUser = async () => {
    const { data } = await supabase.auth.getUser();
    return data.user;
  };

const getDeals = async () => {
  const user = await getUser(); // ←追加

  const { data, error } = await supabase
    .from("deals")
    .select("*")
    .eq("user_id", user?.id) // ←ここ重要🔥
    .order("created_at", { ascending: false }); // ←並び順

  if (error) {
    console.log(error.message);
  } else {
    setDeals(data || []);
  }
};
  // 🔥 ここに書く（getUserの下）
  const addDeal = async () => {
    if (!name) return;

    const user = await getUser();

    const { error } = await supabase.from("deals").insert([
      {
        name,
        deadline,
        user_id: user?.id,
      },
    ]);

    if (error) {
      console.log(error.message);
    } else {
      setName("");
      setDeadline("");
      getDeals();
    }
  };
 useEffect(() => {
  getDeals();
 }, []);
  return (
  
  <div className="min-h-screen bg-gray-100 p-6">
    <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6">

      {/* 🔥 ログイン */}
      <h1 className="text-2xl font-bold mb-4">ログイン</h1>

      <input
        className="border p-2 w-full mb-2 rounded"
        type="email"
        placeholder="メール"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2 rounded"
        type="password"
        placeholder="パスワード"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="flex gap-2 mb-4">
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={handleLogin}>
          ログイン
        </button>

        <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={handleSignup}>
          新規登録
        </button>

        <button className="bg-gray-500 text-white px-4 py-2 rounded" onClick={handleLogout}>
          ログアウト
        </button>
      </div>

      {/* 🔥 案件追加 */}
      <h2 className="text-xl font-semibold mb-2">案件追加</h2>

      <input
        className="border p-2 w-full mb-2 rounded"
        type="text"
        placeholder="案件名"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2 rounded"
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <button
        className="bg-purple-500 text-white px-4 py-2 rounded mb-4"
        onClick={addDeal}
      >
        追加
      </button>

      {/* 🔥 案件一覧 */}
      <h2 className="text-xl font-semibold mb-2">案件一覧</h2>

      <div className="space-y-2">
        {deals.map((deal) => {
          const isExpired = new Date(deal.deadline) < new Date();

          return (
            <div
              key={deal.id}
              className={`p-3 rounded border flex justify-between ${
                isExpired ? "bg-red-100 border-red-300" : "bg-gray-50"
              }`}
            >

              <div>
    <div className="font-medium">{deal.name}</div>
    <div className="text-sm text-gray-500">
      {deal.deadline && new Date(deal.deadline).toLocaleDateString()}
    </div>
  </div>

              <span className="font-medium">{deal.name}</span>

              {isExpired && (
                <span className="text-red-500 text-sm">期限切れ</span>
              )}
            </div>
          );
        })}
      </div>

    </div>
  </div>
  );
  }