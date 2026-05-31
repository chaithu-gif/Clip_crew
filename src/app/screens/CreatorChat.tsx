import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  Send,
} from "lucide-react";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

import {
  auth,
  db,
} from "../../firebase";

import {
  collection,
  addDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";

export default function CreatorChat() {

  const navigate = useNavigate();

  const { chatId } = useParams();

  const [messages,
    setMessages] =
    useState<any[]>([]);

  const [customer,
    setCustomer] =
    useState<any>(null);

  const [message,
    setMessage] =
    useState("");

  useEffect(() => {

    const fetchChat =
      async () => {

        if (!chatId)
          return;

        const chatDoc =
          await getDoc(
            doc(
              db,
              "chats",
              chatId
            )
          );

        if (
          chatDoc.exists()
        ) {

          const chatData =
            chatDoc.data();

          const customerDoc =
            await getDoc(
              doc(
                db,
                "users",
                chatData.customerId
              )
            );

          if (
            customerDoc.exists()
          ) {

            setCustomer(
              customerDoc.data()
            );
          }
        }
      };

    fetchChat();

  }, [chatId]);

  useEffect(() => {

    if (!chatId)
      return;

    const q =
      query(
        collection(
          db,
          "chats",
          chatId,
          "messages"
        ),
        orderBy(
          "createdAt",
          "asc"
        )
      );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const data =
            snapshot.docs.map(
              (doc) => ({
                id: doc.id,
                ...doc.data(),
              })
            );

          setMessages(data);
        }
      );

    return () =>
      unsubscribe();

  }, [chatId]);

  const sendMessage =
    async () => {

      if (
        !message.trim()
      )
        return;

      await addDoc(
        collection(
          db,
          "chats",
          chatId!,
          "messages"
        ),
        {
          text: message,

          senderId:
            auth.currentUser?.uid,

          createdAt:
            serverTimestamp(),
        }
      );

      setMessage("");
    };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* HEADER */}
      <div className="bg-blue-600 text-white p-4 flex items-center gap-3">

        <button
          onClick={() =>
            navigate(-1)
          }
        >
          <ArrowLeft />
        </button>

        <div>

          <h2 className="text-lg font-semibold">

            {customer?.name ||
              "Customer"}

          </h2>

        </div>

      </div>

      {/* MESSAGES */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3">

        {messages.map(
          (msg: any) => {

            const isMine =
              msg.senderId ===
              auth.currentUser?.uid;

            return (

              <div
                key={msg.id}
                className={`flex ${
                  isMine
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`px-4 py-2 rounded-2xl max-w-[75%] ${
                    isMine
                      ? "bg-blue-600 text-white"
                      : "bg-white border"
                  }`}
                >

                  {msg.text}

                </div>

              </div>

            );
          }
        )}

      </div>

      {/* INPUT */}
      <div className="bg-white border-t p-4 flex gap-2">

        <Input
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
          placeholder="Type a reply..."
        />

        <Button
          onClick={
            sendMessage
          }
        >

          <Send className="w-4 h-4" />

        </Button>

      </div>

    </div>
  );
}