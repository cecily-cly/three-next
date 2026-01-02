import { Metadata } from "next";

import { components } from "@/slices";

// This component renders your homepage.
//
// Use Next's generateMetadata function to render page metadata.
//
// Use static data to render the content of the page.

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL('http://localhost:3001'),
    title: "Fizzi 3D Website",
    description: "A 3D website showcasing Fizzi soda cans",
    openGraph: {
      title: "Fizzi 3D Website",
      images: [{ url: "/labels/cherry.png" }],
    },
  };
}

// Static slice data structure
type SliceData = {
  slice_type: string;
  variation: string;
  primary: any;
  items: any[];
};

export default function Index() {
  // Static slices data
  const slices: SliceData[] = [
    {
      slice_type: "hero",
      variation: "default",
      primary: {
        heading: {
          value: [
            {
              type: "heading1",
              content: {
                text: "Fizzi"
              }
            }
          ]
        },
        subheading: {
          value: [
            {
              type: "paragraph",
              content: {
                text: "The ultimate soda experience"
              }
            }
          ]
        },
        body: {
          value: [
            {
              type: "paragraph",
              content: {
                text: "Try our delicious flavors and experience the fizz!"
              }
            }
          ]
        },
        button_text: "Shop Now",
        button_link: {
          url: "#"
        },
        cans_image: {
          url: "/labels/cherry.png",
          width: 100,
          height: 100
        },
        second_heading: {
          value: [
            {
              type: "heading2",
              content: {
                text: "Flavors"
              }
            }
          ]
        },
        second_body: {
          value: [
            {
              type: "paragraph",
              content: {
                text: "Choose from our wide range of delicious flavors"
              }
            }
          ]
        }
      },
      items: []
    },
    {
      slice_type: "alternating_text",
      variation: "default",
      primary: {
        text_group: [
          {
            heading: {
              value: [
                {
                  type: "heading2",
                  content: {
                    text: "Refreshing Taste"
                  }
                }
              ]
            },
            body: {
              value: [
                {
                  type: "paragraph",
                  content: {
                    text: "Our soda is made with the finest ingredients for a refreshing taste that you'll love."
                  }
                }
              ]
            }
          },
          {
            heading: {
              value: [
                {
                  type: "heading2",
                  content: {
                    text: "Quality Ingredients"
                  }
                }
              ]
            },
            body: {
              value: [
                {
                  type: "paragraph",
                  content: {
                    text: "We use only the best ingredients to create our delicious soda flavors."
                  }
                }
              ]
            }
          }
        ]
      },
      items: []
    },
    {
      slice_type: "sky_dive",
      variation: "default",
      primary: {
        sentence: "Experience the fizz",
        flavor: "blackCherry"
      },
      items: []
    }
  ];

  return (
    <div>
      {slices.map((slice, index) => {
        const Component = components[slice.slice_type as keyof typeof components];
        if (Component) {
          return <Component key={index} slice={slice} />;
        }
        return null;
      })}
    </div>
  );
}
