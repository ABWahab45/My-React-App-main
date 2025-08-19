import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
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
  IconButton,
  CircularProgress,
  Box
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { FaEye, FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { addProjectSetting, fetchProjectSettings, updateProjectSetting } from "../../Api/admin";

const ProjectSetting = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [projects, setProjects] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [loading, setLoading] = useState(false);

  const [showDbPassword, setShowDbPassword] = useState(false);
  const [showSapPassword, setShowSapPassword] = useState(false);

  const [newProject, setNewProject] = useState({
    id: 0,
    companyName: "",
    b1LoginURL: "",
    serverName: "",
    databaseName: "",
    dbUserName: "",
    dbPassword: "",
    sapUserName: "",
    sapPassword: "",
    project: "",
    createdBy: "",
    CreatedBy: "",
    CreatedDate: new Date().toISOString(),
    UpdatedDate: new Date().toISOString(),
    isActive: true,
  });

  useEffect(() => {
    const loadProjects = async () => {
      setLoading(true);
      try {
        const result = await fetchProjectSettings();
        if (result.ok) {
          const projectData = Array.isArray(result.data)
            ? result.data
            : result.data?.data || [];
          setProjects(projectData);
        } else {
          Swal.fire("Error", result.message || "Failed to fetch projects.", "error");
        }
      } catch (error) {
        Swal.fire("Error", "Failed to load projects.", "error");
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProject({
      ...newProject,
      [name]: value
    });
  };

  const filteredProjects = projects.filter((p) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      p.project?.toLowerCase().includes(searchLower) ||
      p.companyName?.toLowerCase().includes(searchLower) ||
      p.serverName?.toLowerCase().includes(searchLower) ||
      p.status?.toLowerCase().includes(searchLower)
    );
  });

  const handleRegister = async () => {
    setLoading(true);
    
    try {
      let result;
      if (modalMode === "create") {
        const projectData = {
          id: newProject.id || 0,
          companyName: newProject.companyName,
          b1LoginURL: newProject.b1LoginURL,
          serverName: newProject.serverName,
          databaseName: newProject.databaseName,
          dbUserName: newProject.dbUserName,
          dbPassword: newProject.dbPassword,
          sapUserName: newProject.sapUserName,
          sapPassword: newProject.sapPassword,
          projectName: newProject.project,
          createdBy: "abdul wahab",
          createdDate: new Date().toISOString(),
          updatedBy: "abdul wahab",
          updatedDate: new Date().toISOString()
        };

        console.log('Sending project data:', projectData);
        result = await addProjectSetting(projectData);
        console.log('API response:', result);
      } else {
        result = await updateProjectSetting(newProject, "update");
      }

      if (result.ok) {
        toast.success(`Project ${modalMode === "create" ? "created" : "updated"} successfully!`);

        const refreshResult = await fetchProjectSettings();
        if (refreshResult.ok) {
          const projectData = Array.isArray(refreshResult.data)
            ? refreshResult.data
            : refreshResult.data?.data || [];
          setProjects(projectData);
        }

        handleClose();
      } else {
        console.error('API Error Details:', result);
        const errorMsg = result.message || result.error || result.data?.message || `${modalMode === "create" ? "Creation" : "Update"} failed.`;
        toast.error(errorMsg);
      }
    } catch (err) {
      console.error('Exception caught:', err);
      toast.error("Network error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = (_, reason) => {
    if (reason === "backdropClick") return;
    setOpenModal(false);


    setShowDbPassword(false);
    setShowSapPassword(false);

    setNewProject({
      id: 0,
      companyName: "",
      b1LoginURL: "",
      serverName: "",
      databaseName: "",
      dbUserName: "",
      dbPassword: "",
      sapUserName: "",
      sapPassword: "",
      project: "",
      createdBy: "abdul wahab",
      CreatedBy: "abdul wahab",
      CreatedDate: new Date(),
      UpdatedDate: new Date(),
      UpdatedBy: "Abdul wahab",
      isActive: true,
    });
  };

  const handleOpen = () => {
    setModalMode("create");

    setNewProject({
      id: 0,
      companyName: "",
      b1LoginURL: "",
      serverName: "",
      databaseName: "",
      dbUserName: "",
      dbPassword: "",
      sapUserName: "",
      sapPassword: "",
      project: "",
      createdBy: "abdul wahab",
      CreatedBy: "abdul wahab",
      CreatedDate: new Date().toISOString(),
      UpdatedDate: new Date().toISOString(),
      UpdatedBy: "abdul wahab",
      isActive: true,
    });

    setShowDbPassword(false);
    setShowSapPassword(false);
    setOpenModal(true);
  };

  const handleView = (project) => {
    setModalMode("view");
    setNewProject(project);
    setOpenModal(true);
  };

  const handleEdit = (project) => {
    setModalMode("edit");
    setNewProject(project);
    setOpenModal(true);
  };

  const handleDelete = async (project) => {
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
      try {
        setLoading(true);
        const apiResult = await updateProjectSetting(project, "delete");
        if (apiResult.ok) {
          setProjects((prev) => prev.filter((p) => p.id !== project.id));
          swalWithBootstrapButtons.fire("Deleted!", "Project has been deleted.", "success");
        } else {
          swalWithBootstrapButtons.fire("Error", apiResult.message || "Delete failed", "error");
        }
      } finally {
        setLoading(false);
      }

    } else if (result.dismiss === Swal.DismissReason.cancel) {
      swalWithBootstrapButtons.fire("Cancelled", "Project was not deleted.", "error");
    }
  };

  return (
    <div className="container-fluid px-4" style={{ paddingTop: "70px" }}>
      {loading && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <Box
            sx={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <CircularProgress size={40} />
            <span>Loading...</span>
          </Box>
        </Box>
      )}

      <div className="card shadow border-0 p-3">
        <div className="row mb-3">
          <div className="col-md-6 d-flex align-items-center">
            <h4 className="mb-0">Project Settings</h4>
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
              Add Project
            </Button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Project Name</th>
                <th>Company Name</th>
                <th>Server Name</th>
                <th>Database Name</th>
                <th>Service Layer URL</th>
                <th>Status</th>
                <th>Created Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((p, index) => (
                <tr key={p.project || index}>
                  <td>{index + 1}</td>
                  <td>{p.project}</td>
                  <td>{p.companyName}</td>
                  <td>{p.serverName}</td>
                  <td>{p.databaseName}</td>
                  <td>{p.b1LoginURL}</td>
                  <td>
                    <span className={`badge ${p.status === 'Active' ? 'bg-success' : 'bg-danger'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>{new Date(p.CreatedDate).toLocaleDateString("en-US")}</td>
                  <td style={{ width: "120px" }}>
                    <div className="actions d-flex align-items-center">
                      <Button 
                        title="View Project Details" 
                        className="secondary addMore" 
                        color="secondary" 
                        onClick={() => handleView(p)}
                        aria-label="View project details"
                        tabIndex={0}
                      >
                        <FaEye />
                      </Button>
                      <Button 
                        title="Edit Project Details" 
                        className="success addMore" 
                        color="success" 
                        onClick={() => handleEdit(p)}
                        aria-label="Edit project details"
                        tabIndex={0}
                      >
                        <FaPencilAlt />
                      </Button>
                      <Button 
                        title="Delete Project" 
                        className="error addMore" 
                        color="error" 
                        onClick={() => handleDelete(p)}
                        aria-label="Delete project"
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
          <span>Showing {filteredProjects.length} projects</span>
          <Pagination count={1} color="primary" />
        </div>
      </div>

      <Dialog open={openModal} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle sx={{ m: 0, p: 2 }}>
          {modalMode === "create" ? "Add New Project" : modalMode === "edit" ? "Edit Project" : "Project Details"}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          <div className="row g-3">
            <div className="col-sm-6">
              <TextField
                label="Project Name"
                name="project"
                size="small"
                value={newProject.project}
                onChange={handleInputChange}
                fullWidth
                required
                inputProps={{ readOnly: modalMode === "view" }}
              />
            </div>
            <div className="col-sm-6">
              <TextField
                label="Company Name"
                name="companyName"
                size="small"
                value={newProject.companyName}
                onChange={handleInputChange}
                fullWidth
                required
                inputProps={{ readOnly: modalMode === "view" }}
              />
            </div>

            <div className="col-sm-6">
              <TextField
                label="Service Layer URL"
                name="b1LoginURL"
                size="small"
                value={newProject.b1LoginURL}
                onChange={handleInputChange}
                fullWidth

                inputProps={{ readOnly: modalMode === "view" }}
                placeholder="https://server:50000 (Optional)"
                helperText="Leave empty if you dont have SAP credentials"
              />
            </div>

            <div className="col-sm-6">
              <TextField
                label="Server Name"
                name="serverName"
                size="small"
                value={newProject.serverName}
                onChange={handleInputChange}
                fullWidth
                required
                inputProps={{ readOnly: modalMode === "view" }}
              />
            </div>
            <div className="col-sm-6">
              <TextField
                label="Database Name"
                name="databaseName"
                size="small"
                value={newProject.databaseName}
                onChange={handleInputChange}
                fullWidth
                required
                inputProps={{ readOnly: modalMode === "view" }}
              />
            </div>
            <div className="col-sm-6">
              <TextField
                label="DB User Name"
                name="dbUserName"
                size="small"
                value={newProject.dbUserName}
                onChange={handleInputChange}
                fullWidth
                required
                inputProps={{ readOnly: modalMode === "view" }}
              />
            </div>
            <div className="col-sm-6">
              <TextField
                label="DB Password"
                name="dbPassword"
                type={showDbPassword ? "text" : "password"}
                size="small"
                value={newProject.dbPassword}
                onChange={handleInputChange}
                fullWidth
                required
                inputProps={{ readOnly: modalMode === "view" }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowDbPassword(!showDbPassword)}
                        edge="end"
                        size="small"

                      >
                        {showDbPassword ? <IoMdEyeOff /> : <IoMdEye />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {newProject.b1LoginURL && newProject.b1LoginURL.trim() !== "" && (
              <>
                <div className="col-sm-6">
                  <TextField
                    label="SAP User Name"
                    name="sapUserName"
                    size="small"
                    value={newProject.sapUserName}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    inputProps={{ readOnly: modalMode === "view" }}
                    helperText="Required when Service Layer URL is provided"
                  />
                </div>

                <div className="col-sm-6">
                  <TextField
                    label="SAP Password"
                    name="sapPassword"
                    type={showSapPassword ? "text" : "password"}
                    size="small"
                    value={newProject.sapPassword}
                    onChange={handleInputChange}
                    fullWidth
                    required
                    inputProps={{ readOnly: modalMode === "view" }}
                    helperText="Required when Service Layer URL is provided"
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowSapPassword(!showSapPassword)}
                            edge="end"
                            size="small"
                            disabled={false}
                          >
                            {showSapPassword ? <IoMdEyeOff /> : <IoMdEye />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </div>
              </>
            )}

            {modalMode !== "create" && (
              <>
                <div className="col-sm-6">
                  <TextField
                    label="Created By"
                    size="small"
                    value={newProject.createdBy || ""}
                    fullWidth
                    inputProps={{ readOnly: true }}
                  />
                </div>
                <div className="col-sm-6">
                  <TextField
                    label="Created Date"
                    size="small"
                    value={
                      newProject.CreatedDate
                        ? new Date(newProject.CreatedDate).toLocaleDateString("en-US")
                        : ""
                    }
                    fullWidth
                    inputProps={{ readOnly: true }}
                  />
                </div>
              </>
            )}
          </div>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          {modalMode === "create" && (
            <Button variant="contained" onClick={handleRegister}>
              Create
            </Button>
          )}
          {modalMode === "edit" && (
            <Button variant="contained" onClick={handleRegister}>
              Update
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ProjectSetting;