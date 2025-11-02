import Publisher from "../db/models/Publisher.js";

export function listPublishers() {
  return Publisher.find();
}

export function getPublisherById(id) {
  return Publisher.findById(id);
}

export function createPublisher(data) {
  return Publisher.create(data);
}

export function updatePublisher(id, data) {
  return Publisher.findByIdAndUpdate(id, data, { new: true });
}

export function deletePublisher(id) {
  return Publisher.findByIdAndDelete(id);
}