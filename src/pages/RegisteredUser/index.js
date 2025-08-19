import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import {
  Button,
  Pagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { FaEye, FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { registerUser, fetchRegisteredUsers, updateUser } from "../../Api/admin";

const RegisteredUser = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [users, setUsers] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState("register");

  const [newUser, setNewUser] = useState({
    name: "",
    username: "",
    userType: "",
    createDate: "",
    password: "",
  });

  useEffect(() => {
    const loadUsers = async () => {
      const result = await fetchRegisteredUsers();
      console.log("Fetched Users:", result);

      if (result.ok) {
        const usersData = Array.isArray(result.data)
          ? result.data
          : result.data?.data || [];

        setUsers(usersData);
      } else {
        alert(result.message || "Failed to fetch users.");
      }
    };

    loadUsers();
  }, []);

  const handleInputChange = (e) => {
    setNewUser({ ...newUser, [e.target.name]: e.target.value });
  };

  const filteredUsers = users.filter((u) => {
    const formattedDate = new Date(u.createDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return (
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.userType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formattedDate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.status || "").toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleRegister = async () => {
    const result = await registerUser(newUser);
    if (result.ok) {
      Swal.fire({
        position: "top",
        icon: "success",
        title: "User registered successfully!",
        showConfirmButton: false,
        timer: 1500
      });
      setUsers([...users, { id: users.length + 1, ...newUser, status: "Active" }]);
      handleClose();
    } else {
      alert(result.message || "Registration failed.");
    }
  };

  const handleUpdate = async () => {
    const updatedUser = {
      ...newUser,
      updateDate: new Date().toISOString(),
      isDelete: false
    };

    if (!updatedUser.password) {
      delete updatedUser.password;
    }

    const result = await updateUser(updatedUser, "update");

    if (result.ok) {
      Swal.fire({
        position: "top",
        icon: "success",
        title: "User updated successfully!",
        showConfirmButton: false,
        timer: 1500
      });
      setUsers((prev) =>
        prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
      );
      handleClose();
    } else {
      alert(result.message);
    }
  };

  const handleDelete = async (user) => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success ms-2",
        cancelButton: "btn btn-danger"
      },
      buttonsStyling: false
    });

    const result = await swalWithBootstrapButtons.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true
    });

    if (result.isConfirmed) {
      const deletedUser = {
        ...user,
        isDelete: true,
        deleteDate: new Date().toISOString(),
      };

      const apiResult = await updateUser(deletedUser, "delete");

      if (apiResult.ok) {
        setUsers((prev) => prev.filter((u) => u.id !== user.id));
        swalWithBootstrapButtons.fire("Deleted!", "User has been deleted.", "success");
      } else {
        swalWithBootstrapButtons.fire("Error", apiResult.message || "Delete failed", "error");
      }
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      swalWithBootstrapButtons.fire("Cancelled", "User was not deleted.", "error");
    }
  };

  const handleClose = (_, reason) => {
    if (reason === "backdropClick") return;
    setOpenModal(false);
    setNewUser({
      name: "",
      username: "",
      userType: "",
      password: "",
      createDate: "",
    });
  };

  const handleOpen = () => {
    setModalMode("register");
    setOpenModal(true);
  };

  const handleView = (user) => {
    setModalMode("view");
    setNewUser(user);
    setOpenModal(true);
  }

  const handleEdit = (user) => {
    setModalMode("edit");
    setNewUser({
      id: user.id,
      name: user.name,
      username: user.username,
      userType: user.userType,
      password: "",
      createDate: user.createDate,
      status: user.status || "Active",
    });
    setOpenModal(true);
  };

  return (
    <div className="container-fluid px-4" style={{ paddingTop: "70px" }}>
      <div className="card shadow border-0 p-3">
        <div className="row mb-3">
          <div className="col-md-6 d-flex align-items-center">
            <h4 className="mb-0">Registered Users</h4>
          </div>
          <div className="col-md-6 d-flex justify-content-end gap-2">
            <TextField
              placeholder="Search...."
              size="small"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
            <Button variant="contained" onClick={handleOpen}>
              Register User
            </Button>
          </div>
        </div>
        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Username</th>
                <th>User Type</th>
                <th>Create Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{u.name}</td>
                  <td>{u.username}</td>
                  <td>{u.userType}</td>
                  <td>{new Date(u.createDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</td>
                  <td>
                    <span
                      className={`badge ${u.status === "Active" ? "bg-success" : "bg-danger"
                        }`}
                    >
                      {u.status || "Unknown"}
                    </span>
                  </td>
                  <td style={{ width: '120px' }}>
                    <div className="actions d-flex align-items-center">
                      <Button 
                        title="View User Details" 
                        className="secondary addMore" 
                        color="secondary" 
                        onClick={() => handleView(u)}
                        aria-label="View user details"
                        tabIndex={0}
                      >
                        <FaEye />
                      </Button>
                      <Button 
                        title="Edit User Details" 
                        className="success addMore" 
                        color="success" 
                        onClick={() => handleEdit(u)}
                        aria-label="Edit user details"
                        tabIndex={0}
                      >
                        <FaPencilAlt />
                      </Button>
                      <Button 
                        disabled={u.isDelete} 
                        title="Delete User" 
                        className="error addMore" 
                        color="error" 
                        onClick={() => handleDelete(u)}
                        aria-label="Delete user"
                        tabIndex={0}
                      >
                        <MdDelete />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <span>Showing {filteredUsers.length} users</span>
          <Pagination count={1} color="primary" />
        </div>
      </div>

      <Dialog open={openModal} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ m: 0, p: 2 }}>
          {modalMode === "register" ? "Register New User" : "User Details"}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <div className="row g-3">
            <div className="col-sm-6">
              <TextField
                label="Name"
                name="name"
                size="small"
                value={newUser.name}
                onChange={handleInputChange}
                fullWidth
                inputProps={{ readOnly: modalMode === "view" }}
              />
            </div>
            <div className="col-sm-6">
              <TextField
                label="Username"
                name="username"
                size="small"
                value={newUser.username}
                onChange={handleInputChange}
                fullWidth
                inputProps={{ readOnly: modalMode === "view" }}
              />
            </div>
            <div className="col-sm-6">
              {modalMode === "view" ? (
                <TextField
                  label="User Type"
                  size="small"
                  value={newUser.userType}
                  fullWidth
                  inputProps={{ readOnly: modalMode === "view" }}
                />
              ) : (
                <TextField
                  select
                  label="User Type"
                  name="userType"
                  size="small"
                  value={newUser.userType}
                  onChange={handleInputChange}
                  fullWidth
                >
                  <MenuItem value="Manager">Manager</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                  <MenuItem value="User">User</MenuItem>
                </TextField>
              )}

            </div>

            <div className="col-sm-6">
              {modalMode === "register" ? (
                <TextField
                  type="date"
                  label="Create Date"
                  name="createDate"
                  size="small"
                  value={newUser.createDate}
                  onChange={handleInputChange}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              ) : (
                <TextField
                  label="Create Date"
                  size="small"
                  value={
                    newUser.createDate
                      ? new Date(newUser.createDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                      : ""
                  }
                  fullWidth
                  inputProps={{ readOnly: true }}
                />
              )}
            </div>


            {(modalMode === "register" || modalMode === "edit") && (
              <div className="col-sm-6">
                <TextField
                  type="password"
                  label="Password"
                  name="password"
                  size="small"
                  value={newUser.password}
                  onChange={handleInputChange}
                  fullWidth
                  inputProps={{ readOnly: modalMode === "view" }}
                />
              </div>
            )}

            {modalMode === "view" && (
              <div className="col-sm-6">
                <TextField
                  label="Status"
                  size="small"
                  value={newUser.status || "Unknown"}
                  fullWidth
                  InputProps={{ readOnly: true }}
                />
              </div>
            )}

          </div>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          {modalMode === "register" && (
            <Button variant="contained" onClick={handleRegister}>
              Register
            </Button>
          )}
          {modalMode === "edit" && (
            <Button variant="contained" onClick={handleUpdate}>
              Update
            </Button>
          )}
        </DialogActions>

      </Dialog>
    </div>
  );
};

export default RegisteredUser;