import Types "../types/contact";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func submit(
    submissions : List.List<Types.ContactSubmission>,
    nextId : Nat,
    name : Text,
    email : Text,
    message : Text,
  ) : (Types.SubmitResult, Nat) {
    if (name.size() == 0 or email.size() == 0 or message.size() == 0) {
      return (#err("All fields are required"), nextId);
    };
    let entry : Types.ContactSubmission = {
      id = nextId;
      name;
      email;
      message;
      timestamp = Time.now();
    };
    submissions.add(entry);
    (#ok("Thank you for your message! We will contact you soon."), nextId + 1);
  };

  public func listAll(submissions : List.List<Types.ContactSubmission>) : [Types.ContactSubmission] {
    submissions.toArray();
  };
};
