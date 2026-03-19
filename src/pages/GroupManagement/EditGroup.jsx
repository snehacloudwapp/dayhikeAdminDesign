import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import Input from "../../components/form/input/InputField";
import Select from "../../components/form/Select";
import Label from "../../components/form/Label";
import Button from "../../components/ui/button/Button";

// Initial form structure
const initialGroupData = {
    title: "",
    visibility: "Public",
    bio: "",
    member: "",
    moderators: [],
    activityTypes: [],
    address: "",
    latitude: "",
    longitude: "",
    state: "",
    city: "",
    image: null,
};

const moderatorOptions = [
    { label: "Dani Perry", value: "Dani Perry" },
    { label: "Day Hike", value: "Day Hike" },
    { label: "Evan Birenbaum", value: "Evan Birenbaum" },
    { label: "Tyler Ahles", value: "Tyler Ahles" },
    { label: "Brad", value: "Brad" },
];

const activityTypeOptions = [
    { label: "Boating", value: "boating" },
    { label: "Camping", value: "camping" },
];

const handleMultiSelect = (name, values) => {
    setForm((prev) => ({
        ...prev,
        [name]: values,
    }));
};


export default function EditGroup() {
    const navigate = useNavigate();
    const { groupId } = useParams();

    const [form, setForm] = useState(initialGroupData);
    const [imagePreview, setImagePreview] = useState(null);

    // Fetch existing group details
    useEffect(() => {
        // 🔹 Replace this with real API call
        const groupData = {
            title: "Testing",
            visibility: "Public",
            bio: "Hello",
            member: "",
            address: "Indore, MP, 452016",
            latitude: "22.72470",
            longitude: "75.86646",
            state: "Madhya Pradesh",
            city: "Indore",
            image: "https://via.placeholder.com/300", // existing image
        };

        setForm((prev) => ({
            ...prev,
            ...groupData,
        }));

        setImagePreview(groupData.image);
    }, [groupId]);

    // Cleanup image preview on unmount
    useEffect(() => {
        return () => {
            if (imagePreview && imagePreview.startsWith("blob:")) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Remove old blob preview
        if (imagePreview && imagePreview.startsWith("blob:")) {
            URL.revokeObjectURL(imagePreview);
        }

        const previewUrl = URL.createObjectURL(file);

        setForm((prev) => ({
            ...prev,
            image: file,
        }));

        setImagePreview(previewUrl);
    };

    const handleSubmit = () => {
        // If sending to backend
        const payload = new FormData();
        Object.keys(form).forEach((key) => {
            payload.append(key, form[key]);
        });

        console.log("Updated Group Payload:", Object.fromEntries(payload));

        toast.success("Group updated successfully");
        navigate("/groups");
    };

    return (
        <>
            <PageBreadcrumb pageTitle="Edit Group" />

            <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <Label>Group Title</Label>
                        <Input name="title" value={form.title} onChange={handleChange} />
                    </div>

                    <div>
                        <Label>Visibility</Label>
                        <Select
                            name="visibility"
                            value={form.visibility}
                            onChange={handleChange}
                            options={[
                                { label: "Public", value: "Public" },
                                { label: "Private", value: "Private" },
                            ]}
                        />
                    </div>

                    {/* Moderators */}
                    <div>
                        <Label>Moderators</Label>
                        <Select
                            isMulti
                            name="moderators"
                            value={moderatorOptions.filter((opt) =>
                                form.moderators.includes(opt.value)
                            )}
                            options={moderatorOptions}
                            onChange={(selected) =>
                                handleMultiSelect(
                                    "moderators",
                                    selected.map((opt) => opt.value)
                                )
                            }
                        />
                    </div>

                    {/* Activity Type */}
                    <div>
                        <Label>Activity Type</Label>
                        <Select
                            isMulti
                            name="activityTypes"
                            value={activityTypeOptions.filter((opt) =>
                                form.activityTypes.includes(opt.value)
                            )}
                            options={activityTypeOptions}
                            onChange={(selected) =>
                                handleMultiSelect(
                                    "activityTypes",
                                    selected.map((opt) => opt.value)
                                )
                            }
                        />
                    </div>

                </div>

                {/* Bio */}
                <div>
                    <Label>Bio</Label>
                    <textarea
                        name="bio"
                        rows={4}
                        value={form.bio}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 p-3"
                    />
                </div>

                {/* Members */}
                <div>
                    <Label>Members (optional)</Label>
                    <Input name="member" value={form.member} onChange={handleChange} />
                </div>

                {/* Address */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <Label>Address</Label>
                        <Input name="address" value={form.address} onChange={handleChange} />
                    </div>

                    <div>
                        <Label>Latitude</Label>
                        <Input name="latitude" value={form.latitude} onChange={handleChange} />
                    </div>

                    <div>
                        <Label>Longitude</Label>
                        <Input name="longitude" value={form.longitude} onChange={handleChange} />
                    </div>

                    <div>
                        <Label>State</Label>
                        <Input name="state" value={form.state} onChange={handleChange} />
                    </div>

                    <div>
                        <Label>City</Label>
                        <Input name="city" value={form.city} onChange={handleChange} />
                    </div>
                </div>

                {/* Image Upload */}
                <div>
                    <Label>Group Image</Label>
                    <Input type="file" accept="image/*" onChange={handleImageChange} />

                    {imagePreview && (
                        <div className="mt-3">
                            <Label>Preview</Label>
                            <img
                                src={imagePreview}
                                alt="Group Preview"
                                className="h-32 w-32 rounded-lg object-cover border border-gray-200"
                            />
                        </div>
                    )}
                </div>

                {/* Submit */}
                <div>
                    <Button variant="primary" onClick={handleSubmit}>
                        Update Group
                    </Button>
                </div>
            </div>
        </>
    );
}
