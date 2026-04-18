import Types "../types/contact";
import ContactLib "../lib/contact";
import List "mo:core/List";

mixin (submissions : List.List<Types.ContactSubmission>) {
  var nextId : Nat = 0;

  public shared func submitContact(name : Text, email : Text, message : Text) : async Types.SubmitResult {
    let (result, newId) = ContactLib.submit(submissions, nextId, name, email, message);
    nextId := newId;
    result;
  };

  public query func listContacts() : async [Types.ContactSubmission] {
    ContactLib.listAll(submissions);
  };
};
