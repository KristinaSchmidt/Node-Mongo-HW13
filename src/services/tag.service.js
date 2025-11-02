import Tag from "../db/models/Tag.js";


export function getAllTag() {
    return Tag.find();
}


export function getTagById(id) {
    return Tag.findById(id);
}

export function createTag(data) {
    return Tag.create(data);
}


export function updateTag(id, data) {
    return Tag.findByIdAndUpdate(id, data, { new: true});
}

export function deleteTag(id) {
    return Tag.findByIdAndDelete(id);
}