import Time "mo:core/Time";
import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  type ProductCategory = {
    #grain;
    #spice;
    #pulse;
  };

  type Product = {
    name : Text;
    description : Text;
    category : ProductCategory;
  };

  type Inquiry = {
    name : Text;
    email : Text;
    company : Text;
    message : Text;
    timestamp : Int;
  };

  let inquiries = List.empty<Inquiry>();
  var inquiryCount = 0;

  let products = List.fromArray<Product>(
    [
      {
        name = "Wheat";
        description = "High-quality wheat grains for export.";
        category = #grain;
      },
      {
        name = "Rice";
        description = "Premium rice varieties for global markets.";
        category = #grain;
      },
      {
        name = "Corn";
        description = "Export-grade corn kernels.";
        category = #grain;
      },
      {
        name = "Soybeans";
        description = "GMO and non-GMO soybeans available.";
        category = #grain;
      },
      {
        name = "Mixed Spices";
        description = "Organic spice blends for culinary use.";
        category = #spice;
      },
      {
        name = "Red Lentils";
        description = "High-protein pulse for food industry.";
        category = #pulse;
      },
    ]
  );

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, company : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      name;
      email;
      company;
      message;
      timestamp = Time.now();
    };
    inquiries.add(inquiry);
    inquiryCount += 1;
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.toArray();
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.toArray();
  };

  public query ({ caller }) func getInquiryCount() : async Nat {
    inquiryCount;
  };
};
