// import { useState, useContext, useEffect } from "react";
// import api from "../api/axios";
// import Modal from "../components/Modal";
// import { AuthContext } from "../context/AuthContext";

// export default function Profile() {
//   const { user, setUser } = useContext(AuthContext);
//   const [myItems, setMyItems] = useState([]);
//   const [requestsMade, setRequestsMade] = useState([]);
//   const [requestsReceived, setRequestsReceived] = useState([]);
//   const [activeTab, setActiveTab] = useState("items");
//   const [loading, setLoading] = useState(true);

//   // Modal states
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState(null);
//   const [editableItem, setEditableItem] = useState(null);

//   const [profileModalOpen, setProfileModalOpen] = useState(false);
//   const [editedProfile, setEditedProfile] = useState({ name: "", email: "" });

//   // Open profile edit modal
//   const openProfileModal = () => {
//     setEditedProfile({ name: user.name, email: user.email });
//     setProfileModalOpen(true);
//   };

//   const saveProfileChanges = async () => {
//     try {
//       const res = await api.put("/auth/me", editedProfile); // matches /api/auth/me
//       setUser(res.data);
//       setProfileModalOpen(false);
//     } catch (err) {
//       console.error("Failed to update profile:", err);
//     }
//   };

//   const statusBadge = (status) => (
//     <span
//       className={`px-2 py-1 rounded text-xs font-medium ${
//         status === "Approved"
//           ? "bg-green-100 text-green-800"
//           : status === "Pending"
//           ? "bg-yellow-100 text-yellow-800"
//           : "bg-gray-200 text-gray-700"
//       }`}
//     >
//       {status}
//     </span>
//   );

//   const openItemModal = (item) => {
//     setEditableItem(item.status !== "Approved" ? item : null);
//     setModalContent(
//       <div className="flex flex-col gap-2">
//         <img
//           src={item.images?.[0]}
//           alt={item.name}
//           className="h-40 w-full object-cover rounded"
//         />
//         {editableItem ? (
//           <>
//             <input
//               type="text"
//               className="border p-2 rounded w-full"
//               defaultValue={item.name}
//               onChange={(e) =>
//                 setEditableItem({ ...editableItem, name: e.target.value })
//               }
//             />
//             <textarea
//               className="border p-2 rounded w-full"
//               defaultValue={item.description}
//               onChange={(e) =>
//                 setEditableItem({ ...editableItem, description: e.target.value })
//               }
//             />
//             <button
//               className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
//               onClick={async () => {
//                 await api.put(`/items/${editableItem._id}`, editableItem); // matches /api/items/:id
//                 setMyItems(
//                   myItems.map((i) =>
//                     i._id === editableItem._id ? editableItem : i
//                   )
//                 );
//                 setModalOpen(false);
//               }}
//             >
//               Save Changes
//             </button>
//           </>
//         ) : (
//           <>
//             <h3 className="font-semibold">{item.name}</h3>
//             <p>{item.description}</p>
//             {statusBadge(item.status)}
//           </>
//         )}
//       </div>
//     );
//     setModalOpen(true);
//   };

//   const openRequestModal = (req, received = false) => {
//     setModalContent(
//       <div className="flex flex-col gap-2">
//         <h3 className="font-semibold mb-2">{req.item?.name || req.itemTitle}</h3>
//         <p className="text-sm mb-2">
//           {received
//             ? `From: ${req.requester?.name || req.requester || "Unknown"}`
//             : `Owner: ${req.item?.user?.name || req.item?.user || "Unknown"}`}
//         </p>
//         <p className="mb-2">{req.message}</p>
//         {statusBadge(req.status)}
//         {received && req.status === "Pending" && (
//           <div className="flex gap-2 mt-2">
//             <button
//               className="px-3 py-1 bg-green-600 text-white rounded"
//               onClick={async () => {
//                 await api.put(`/requests/${req._id}`, { status: "Approved" }); // matches /api/requests/:id
//                 setRequestsReceived(
//                   requestsReceived.map((r) =>
//                     r._id === req._id ? { ...r, status: "Approved" } : r
//                   )
//                 );
//                 setModalOpen(false);
//               }}
//             >
//               Approve
//             </button>
//             <button
//               className="px-3 py-1 border rounded"
//               onClick={async () => {
//                 await api.put(`/requests/${req._id}`, { status: "Rejected" }); // matches /api/requests/:id
//                 setRequestsReceived(
//                   requestsReceived.map((r) =>
//                     r._id === req._id ? { ...r, status: "Rejected" } : r
//                   )
//                 );
//                 setModalOpen(false);
//               }}
//             >
//               Decline
//             </button>
//           </div>
//         )}
//       </div>
//     );
//     setModalOpen(true);
//   };

//   // Fetch user-specific data
//   useEffect(() => {
//     const fetchData = async () => {
//       if (!user) return;
//       try {
//         const itemsRes = await api.get("/items/my"); // /api/items/my
//         setMyItems(itemsRes.data);

//         const requestsMadeRes = await api.get("/requests/my"); // /api/requests/my
//         setRequestsMade(requestsMadeRes.data);

//         const requestsReceivedRes = await api.get("/requests/received"); // /api/requests/received
//         setRequestsReceived(requestsReceivedRes.data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, [user]);

//   if (loading) return <p className="text-center mt-20">Loading...</p>;
//   if (!user) return <p className="text-center mt-20">No user data found.</p>;

//   return (
//     <div className="min-h-screen bg-gray-900">
//       <div className="container mx-auto px-4 py-8">
//         {/* Profile Header */}
//         <div className="bg-white rounded-lg shadow p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
//           <img
//             src={user.avatar}
//             alt={user.name}
//             className="h-24 w-24 rounded-full object-cover"
//           />
//           <div className="flex-1">
//             <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
//             <p className="text-gray-500 mb-1">{user.email}</p>
//             <p className="text-muted-foreground">
//               Member since{" "}
//               {new Date(user.createdAt).toLocaleString("default", {
//                 month: "numeric",
//                 year: "numeric",
//               })}
//             </p>
//           </div>
//           <button
//             className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
//             onClick={() => setActiveTab("profile")}
//           >
//             Edit Profile
//           </button>
//         </div>

//         {/* Tabs */}
//         <div className="flex gap-4 mb-6">
//           <button
//             className={`px-4 py-2 rounded ${
//               activeTab === "items"
//                 ? "bg-blue-600 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//             onClick={() => setActiveTab("items")}
//           >
//             My Items ({myItems.length})
//           </button>
//           <button
//             className={`px-4 py-2 rounded ${
//               activeTab === "requests-made"
//                 ? "bg-blue-600 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//             onClick={() => setActiveTab("requests-made")}
//           >
//             Requests Made ({requestsMade.length})
//           </button>
//           <button
//             className={`px-4 py-2 rounded ${
//               activeTab === "requests-received"
//                 ? "bg-blue-600 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//             onClick={() => setActiveTab("requests-received")}
//           >
//             Requests Received ({requestsReceived.length})
//           </button>
//           <button
//             className={`px-4 py-2 rounded ${
//               activeTab === "profile"
//                 ? "bg-blue-600 text-white"
//                 : "bg-gray-200 text-gray-700"
//             }`}
//             onClick={() => setActiveTab("profile")}
//           >
//             Profile Info
//           </button>
//         </div>

//         {/* Tab Content */}
//         {activeTab === "items" && (
//           <div>
//             <h2 className="text-xl font-semibold text-white mb-4">My Items</h2>
//             <div className="grid gap-4">
//               {myItems.map((item) => (
//                 <div
//                   key={item._id}
//                   className="flex items-center gap-4 bg-white shadow rounded p-4"
//                 >
//                   <img
//                     src={item.images?.[0]}
//                     alt={item.name}
//                     className="h-16 w-16 rounded-lg object-cover"
//                   />
//                   <div className="flex-1">
//                     <h3 className="font-semibold">{item.name}</h3>
//                     <div className="flex items-center gap-2 mt-1">
//                       {statusBadge(item.status)}
//                       <span className="text-sm text-gray-500">
//                         {item.requests?.length || 0} request
//                         {item.requests?.length !== 1 ? "s" : ""}
//                       </span>
//                     </div>
//                   </div>
//                   <div className="flex gap-2">
//                     <button
//                       className="px-3 py-1 border rounded hover:bg-gray-100"
//                       onClick={() => openItemModal(item)}
//                     >
//                       View
//                     </button>
//                     {item.status !== "Approved" && (
//                       <button
//                         className="px-3 py-1 border rounded hover:bg-gray-100"
//                         onClick={() => openItemModal(item)}
//                       >
//                         Edit
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {activeTab === "requests-made" && (
//           <div>
//             <h2 className="text-xl font-semibold mb-4 text-white">
//               Requests Made
//             </h2>
//             <div className="grid gap-4">
//               {requestsMade.map((req) => (
//                 <div
//                   key={req._id}
//                   className="flex items-center gap-4 bg-white shadow rounded p-4"
//                 >
//                   <img
//                     src={req.item?.images?.[0] || ""}
//                     alt={req.item?.name || req.itemTitle}
//                     className="h-16 w-16 rounded-lg object-cover"
//                   />
//                   <div className="flex-1">
//                     <h3 className="font-semibold">
//                       {req.item?.name || req.itemTitle}
//                     </h3>
//                     <p className="text-sm text-gray-500">
//                       Owner: {req.item?.user?.name || req.item?.user || "Unknown"} •{" "}
//                       {new Date(req.createdAt).toLocaleDateString()}
//                     </p>
//                     {statusBadge(req.status)}
//                   </div>
//                   <button
//                     className="px-3 py-1 border rounded hover:bg-gray-100"
//                     onClick={() => openRequestModal(req)}
//                   >
//                     View
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {activeTab === "requests-received" && (
//           <div>
//             <h2 className="text-xl font-semibold mb-4 text-white">
//               Requests Received
//             </h2>
//             <div className="grid gap-4">
//               {requestsReceived.map((req) => (
//                 <div
//                   key={req._id}
//                   className="bg-white shadow rounded p-4 space-y-3"
//                 >
//                   <div className="flex items-center justify-between">
//                     <div>
//                       <h3 className="font-semibold">{req.itemTitle}</h3>
//                       <p className="text-sm text-gray-500">
//                         From: {req.requester?.name || req.requester || "Unknown"} •{" "}
//                         {new Date(req.createdAt).toLocaleDateString()}
//                       </p>
//                     </div>
//                     {statusBadge(req.status)}
//                   </div>
//                   <p className="text-sm bg-gray-100 p-3 rounded-lg">
//                     "{req.message}"
//                   </p>
//                   {req.status === "Pending" && (
//                     <div className="flex gap-2">
//                       <button
//                         className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
//                         onClick={() => openRequestModal(req, true)}
//                       >
//                         Approve/Reject
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {activeTab === "profile" && (
//           <div>
//             <h2 className="text-xl font-semibold mb-4 text-white">
//               Profile Information
//             </h2>
//             <div className="bg-white shadow rounded p-6 space-y-4">
//               <div>
//                 <label className="text-sm font-medium">Full Name</label>
//                 <p className="text-gray-500">{user.name}</p>
//               </div>
//               <div>
//                 <label className="text-sm font-medium">Email</label>
//                 <p className="text-gray-500">{user.email}</p>
//               </div>
//               <div>
//                 <label className="text-sm font-medium">Member Since</label>
//                 <p className="text-muted-foreground">
//                   {new Date(user.createdAt).toLocaleString("default", {
//                     month: "long",
//                     year: "numeric",
//                   })}
//                 </p>
//               </div>
//               <button
//                 className="px-4 py-2 border rounded hover:bg-gray-100"
//                 onClick={openProfileModal}
//               >
//                 Edit Information
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Modals */}
//         <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Details">
//           {modalContent}
//         </Modal>
//         <Modal
//           isOpen={profileModalOpen}
//           onClose={() => setProfileModalOpen(false)}
//           title="Edit Profile"
//         >
//           <div className="flex flex-col gap-4">
//             <div>
//               <label className="text-sm font-medium">Full Name</label>
//               <input
//                 type="text"
//                 className="border p-2 rounded w-full"
//                 value={editedProfile.name}
//                 onChange={(e) =>
//                   setEditedProfile({ ...editedProfile, name: e.target.value })
//                 }
//               />
//             </div>
//             <div>
//               <label className="text-sm font-medium">Email</label>
//               <input
//                 type="email"
//                 className="border p-2 rounded w-full"
//                 value={editedProfile.email}
//                 onChange={(e) =>
//                   setEditedProfile({ ...editedProfile, email: e.target.value })
//                 }
//               />
//             </div>
//             <button
//               className="px-4 py-2 bg-blue-600 text-white rounded"
//               onClick={saveProfileChanges}
//             >
//               Save Changes
//             </button>
//           </div>
//         </Modal>
//       </div>
//     </div>
//   );
// }

























import { useState, useContext, useEffect } from "react";
import api from "../api/axios";
import Modal from "../components/Modal";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useContext(AuthContext);
  const [myItems, setMyItems] = useState([]);
  const [requestsMade, setRequestsMade] = useState([]);
  const [requestsReceived, setRequestsReceived] = useState([]);
  const [activeTab, setActiveTab] = useState("items");
  const [loading, setLoading] = useState(true);

  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [editableItem, setEditableItem] = useState(null);

  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editedProfile, setEditedProfile] = useState({ name: "", email: "" });

  // Open profile edit modal
  const openProfileModal = () => {
    setEditedProfile({ name: user.name, email: user.email });
    setProfileModalOpen(true);
  };

  const saveProfileChanges = async () => {
    try {
      const res = await api.put("/auth/me", editedProfile);
      setUser(res.data);
      setProfileModalOpen(false);
    } catch (err) {
      console.error("Failed to update profile:", err);
    }
  };

  const statusBadge = (status) => (
    <span
      className={`px-2 py-1 rounded text-xs font-medium ${
        status === "Approved"
          ? "bg-green-100 text-green-800"
          : status === "Pending"
          ? "bg-yellow-100 text-yellow-800"
          : "bg-gray-200 text-gray-700"
      }`}
    >
      {status}
    </span>
  );

  // --- ITEMS MODALS ---

  const openViewItemModal = (item) => {
    setModalContent(
      <div className="flex flex-col gap-2">
        <img
          src={item.images?.[0] || null}
          alt={item.name}
          className="h-40 w-full object-cover rounded"
        />
        <h3 className="font-semibold">{item.name}</h3>
        <p>{item.description}</p>
        {statusBadge(item.status)}
      </div>
    );
    setModalOpen(true);
  };

  const openEditItemModal = (item) => {
    setEditableItem({ ...item });
    setModalContent(
      <div className="flex flex-col gap-2">
        <img
          src={item.images?.[0] || null}
          alt={item.name}
          className="h-40 w-full object-cover rounded"
        />
        <input
          type="text"
          className="border p-2 rounded w-full"
          value={editableItem?.name || ""}
          onChange={(e) =>
            setEditableItem({ ...editableItem, name: e.target.value })
          }
        />
        <textarea
          className="border p-2 rounded w-full"
          value={editableItem?.description || ""}
          onChange={(e) =>
            setEditableItem({ ...editableItem, description: e.target.value })
          }
        />
        <button
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
          onClick={async () => {
            await api.put(`/items/${editableItem._id}`, editableItem);
            setMyItems(
              myItems.map((i) =>
                i._id === editableItem._id ? editableItem : i
              )
            );
            setModalOpen(false);
          }}
        >
          Save Changes
        </button>
      </div>
    );
    setModalOpen(true);
  };

  // --- REQUEST MODAL ---

  const openRequestModal = (req, received = false) => {
    setModalContent(
      <div className="flex flex-col gap-2">
        <h3 className="font-semibold mb-2">{req.item?.name || req.itemTitle}</h3>
        <p className="text-sm mb-2">
          {received
            ? `From: ${req.requester?.name || req.requester || "Unknown"}`
            : `Owner: ${req.item?.user?.name || req.item?.user || "Unknown"}`}
        </p>
        <p className="mb-2">{req.message}</p>
        {statusBadge(req.status)}
        {received && req.status === "Pending" && (
          <div className="flex gap-2 mt-2">
            <button
              className="px-3 py-1 bg-green-600 text-white rounded"
              onClick={async () => {
                await api.put(`/requests/${req._id}`, { status: "Approved" });
                setRequestsReceived(
                  requestsReceived.map((r) =>
                    r._id === req._id ? { ...r, status: "Approved" } : r
                  )
                );
                setModalOpen(false);
              }}
            >
              Approve
            </button>
            <button
              className="px-3 py-1 border rounded"
              onClick={async () => {
                await api.put(`/requests/${req._id}`, { status: "Rejected" });
                setRequestsReceived(
                  requestsReceived.map((r) =>
                    r._id === req._id ? { ...r, status: "Rejected" } : r
                  )
                );
                setModalOpen(false);
              }}
            >
              Decline
            </button>
          </div>
        )}
      </div>
    );
    setModalOpen(true);
  };

  // --- FETCH DATA ---
  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      try {
        const itemsRes = await api.get("/items/my");
        setMyItems(itemsRes.data);

        const requestsMadeRes = await api.get("/requests/my");
        setRequestsMade(requestsMadeRes.data);

        const requestsReceivedRes = await api.get("/requests/received");
        setRequestsReceived(requestsReceivedRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (!user) return <p className="text-center mt-20">No user data found.</p>;

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <img
            src={user.avatar || null}
            alt={user.name}
            className="h-24 w-24 rounded-full object-cover"
          />
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
            <p className="text-gray-500 mb-1">{user.email}</p>
            <p className="text-muted-foreground">
              Member since{" "}
              {new Date(user.createdAt).toLocaleString("default", {
                month: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <button
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
            onClick={() => setActiveTab("profile")}
          >
            Edit Profile
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            className={`px-4 py-2 rounded ${
              activeTab === "items"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActiveTab("items")}
          >
            My Items ({myItems.length})
          </button>
          <button
            className={`px-4 py-2 rounded ${
              activeTab === "requests-made"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActiveTab("requests-made")}
          >
            Requests Made ({requestsMade.length})
          </button>
          <button
            className={`px-4 py-2 rounded ${
              activeTab === "requests-received"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActiveTab("requests-received")}
          >
            Requests Received ({requestsReceived.length})
          </button>
          <button
            className={`px-4 py-2 rounded ${
              activeTab === "profile"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => setActiveTab("profile")}
          >
            Profile Info
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "items" && (
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">My Items</h2>
            <div className="grid gap-4">
              {myItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4 bg-white shadow rounded p-4"
                >
                  <img
                    src={item.images?.[0] || null}
                    alt={item.name}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      {statusBadge(item.status)}
                      <span className="text-sm text-gray-500">
                        {item.requests?.length || 0} request
                        {item.requests?.length !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      className="px-3 py-1 border rounded hover:bg-gray-100"
                      onClick={() => openViewItemModal(item)}
                    >
                      View
                    </button>
                    <button
                      className="px-3 py-1 border rounded hover:bg-gray-100"
                      onClick={() => openEditItemModal(item)}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "requests-made" && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-white">
              Requests Made
            </h2>
            <div className="grid gap-4">
              {requestsMade.map((req) => (
                <div
                  key={req._id}
                  className="flex items-center gap-4 bg-white shadow rounded p-4"
                >
                  <img
                    src={req.item?.images?.[0] || null}
                    alt={req.item?.name || req.itemTitle}
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">
                      {req.item?.name || req.itemTitle}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Owner: {req.item?.user?.name || req.item?.user || "Unknown"} •{" "}
                      {new Date(req.createdAt).toLocaleDateString()}
                    </p>
                    {statusBadge(req.status)}
                  </div>
                  <button
                    className="px-3 py-1 border rounded hover:bg-gray-100"
                    onClick={() => openRequestModal(req)}
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "requests-received" && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-white">
              Requests Received
            </h2>
            <div className="grid gap-4">
              {requestsReceived.map((req) => (
                <div
                  key={req._id}
                  className="bg-white shadow rounded p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{req.itemTitle}</h3>
                      <p className="text-sm text-gray-500">
                        From: {req.requester?.name || req.requester || "Unknown"} •{" "}
                        {new Date(req.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    {statusBadge(req.status)}
                  </div>
                  <p className="text-sm bg-gray-100 p-3 rounded-lg">
                    "{req.message}"
                  </p>
                  {req.status === "Pending" && (
                    <div className="flex gap-2">
                      <button
                        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                        onClick={() => openRequestModal(req, true)}
                      >
                        Approve/Reject
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div>
            <h2 className="text-xl font-semibold mb-4 text-white">
              Profile Information
            </h2>
            <div className="bg-white shadow rounded p-6 space-y-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <p className="text-gray-500">{user.name}</p>
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <p className="text-gray-500">{user.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium">Member Since</label>
                <p className="text-muted-foreground">
                  {new Date(user.createdAt).toLocaleString("default", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <button
                className="px-4 py-2 border rounded hover:bg-gray-100"
                onClick={openProfileModal}
              >
                Edit Information
              </button>
            </div>
          </div>
        )}

        {/* Modals */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Details">
          {modalContent}
        </Modal>
        <Modal
          isOpen={profileModalOpen}
          onClose={() => setProfileModalOpen(false)}
          title="Edit Profile"
        >
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input
                type="text"
                className="border p-2 rounded w-full"
                value={editedProfile.name}
                onChange={(e) =>
                  setEditedProfile({ ...editedProfile, name: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                className="border p-2 rounded w-full"
                value={editedProfile.email}
                onChange={(e) =>
                  setEditedProfile({ ...editedProfile, email: e.target.value })
                }
              />
            </div>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded"
              onClick={saveProfileChanges}
            >
              Save Changes
            </button>
          </div>
        </Modal>
      </div>
    </div>
  );
}
