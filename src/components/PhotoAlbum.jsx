import FlexBox from "./containers/FlexBox";

const PhotoAlbum = ({ photos = [] }) => {
  // Group photos by category
  const groupedPhotos = photos.reduce((acc, photo) => {
    const cat = photo.category || "Miscellaneous";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(photo);
    return acc;
  }, {});

  // Descriptions lookup for categories
  const categoryDescriptions = {
    Nature: "Exploring the serene beauty of the natural world.",
    Architecture: "Appreciating the lines and forms of iconic structures.",
    Urban: "Capturing the vibrant pulse of modern city life.",
    Miscellaneous: "A collection of various interesting captures.",
  };

  return (
    <FlexBox direction="column" width="100%" gap="50px">
      {/* Album Summary */}
      <FlexBox
        justify="space-between"
        align="baseline"
        style={{ borderBottom: "1px solid #ddd", paddingBottom: "15px" }}
      >
        <h2 style={{ margin: 0, color: "#222" }}>Photo Collections</h2>
        <div style={{ fontSize: "0.9rem", color: "#666" }}>
          Total images in album: <strong>{photos.length}</strong>
        </div>
      </FlexBox>

      {Object.entries(groupedPhotos).map(([category, items]) => (
        <FlexBox key={category} direction="column" gap="25px">
          {/* Category Section Header */}
          <div style={{ borderLeft: "4px solid #00bcd4", paddingLeft: "20px" }}>
            <h3
              style={{ margin: "0 0 8px 0", fontSize: "1.5rem", color: "#333" }}
            >
              {category}
            </h3>
            <p style={{ margin: 0, color: "#777", fontSize: "0.95rem" }}>
              {categoryDescriptions[category] ||
                categoryDescriptions.Miscellaneous}
            </p>
          </div>

          {/* Image Grid for this Category */}
          <FlexBox wrap="wrap" gap="20px" justify="flex-start">
            {items.map((photo) => (
              <FlexBox
                key={photo.id}
                direction="column"
                basis="30%"
                grow={0}
                shrink={0}
                maxWidth="270px"
                style={{
                  overflow: "hidden",
                  align: "center",
                  cursor: "pointer",
                  background: "#fff",
                  borderRadius: "50%",
                  //   transform: "scale(1)
                  boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 40px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 30px rgba(0,0,0,0.08)";
                }}
              >
                <img
                  src={photo.url}
                  alt={photo.title || " "}
                  style={{
                    width: "100%",
                    aspectRatio: "4/3",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                {photo.title && (
                  <div
                    style={{
                      padding: "15px",
                      fontWeight: "600",
                      color: "#444",
                      textAlign: "center",
                    }}
                  >
                    {photo.title}
                  </div>
                )}
              </FlexBox>
            ))}
          </FlexBox>
        </FlexBox>
      ))}
    </FlexBox>
  );
};

export default PhotoAlbum;
