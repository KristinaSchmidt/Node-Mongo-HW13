import Magazine from "../db/models/Magazine.js";

export function listMagazines() {
  return Magazine.find().populate("publisher");
}

export function getMagazineById(id) {
  return Magazine.findById(id).populate("publisher");
}

export function createMagazine(data) {
  return Magazine.create(data);
}

export function updateMagazine(id, data) {
  return Magazine.findByIdAndUpdate(id, data, { new: true }).populate("publisher");
}

export function deleteMagazine(id) {
  return Magazine.findByIdAndDelete(id);
}

export function listMagazinesByPublisher(publisherId) {
  return Magazine.find({ publisher: publisherId }).populate("publisher");
}