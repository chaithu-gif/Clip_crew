import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../../firebase";

export default function CreatorMessages() {

  const navigate =
    useNavigate();

  const [chats,
    setChats] =
    useState<any[]>([]);

  useEffect(() => {

    const fetchChats =
      async () => {

        const user =
          auth.currentUser;

        if (!user)
          return;

        const q =
          query(
            collection(
              db,
              "chats"
            ),
            where(
              "creatorId",
              "==",
              user.uid
            )
          );

        const snapshot =
          await getDocs(q);

        const data =
          snapshot.docs.map(
            (doc) => ({
              id: doc.id,
              ...doc.data(),
            })
          );

        setChats(data);
      };

    fetchChats();

  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      <h1 className="text-2xl font-bold mb-6">
        Messages
      </h1>

      {chats.length === 0 ? (

        <div className="bg-white p-6 rounded-xl">
          No messages yet
        </div>

      ) : (

        <div className="space-y-4">

          {chats.map(
            (chat: any) => (

              <div
                key={chat.id}
                onClick={() =>
                  navigate(
                    `/creator-chat/${chat.id}`
                  )
                }
                className="bg-white p-4 rounded-xl border cursor-pointer hover:bg-gray-50"
              >

                <h3 className="font-semibold">
                  Customer
                </h3>

                <p className="text-gray-600">

                  {
                    chat.lastMessage
                  }

                </p>

              </div>

            )
          )}

        </div>

      )}

    </div>
  );
}