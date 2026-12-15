import {
  useFashionTheme,
  ZAvatar,
  ZCaption,
  ZCard,
  ZGrid,
  ZImage,
  ZLink,
  ZParagraph,
  ZStack,
  ZSubtitle,
} from "@zthun/fashion-boutique";
import { ZSizeFixed, ZSizeVaried } from "@zthun/fashion-tailor";

import { UrlLinkedIn, ZRouteAboutMe } from "../app/site-map.js";

/**
 * Displays the biography, contact information and education.
 *
 * @returns
 *        The profile, contact and education cards.
 */
export function ZAboutMePage() {
  const { secondary } = useFashionTheme();

  return (
    <ZStack className="ZAboutMePage-root" gap={ZSizeFixed.Large}>
      <ZCard
        className="ZAboutMePage-synopsis"
        TitleProps={{
          heading: ZRouteAboutMe.name,
          subHeading: ZRouteAboutMe.description,
          avatar: (
            <ZAvatar value={ZRouteAboutMe.avatar} width={ZSizeFixed.Medium} />
          ),
        }}
      >
        <ZGrid
          columns={{ xl: "auto 1fr", sm: "1fr" }}
          gap={ZSizeFixed.Large}
          align={{ items: "center", content: "center" }}
          justify={{ items: "center", content: "center" }}
        >
          <div style={{ maxWidth: "20rem" }}>
            <ZImage
              src="/images/about/anthony.png"
              width={ZSizeVaried.Full}
              fit="scale-down"
            />
          </div>

          <div>
            <ZParagraph>My name is Anthony Bonta.</ZParagraph>

            <ZParagraph>
              I am a software engineer with 20 years of hands-on experience
              building scalable, maintainable systems across the full stack. I
              specialize in taking complex technical problems and making them
              solvable, sustainable, and understandable.
            </ZParagraph>

            <ZParagraph>
              As a Principal Engineer, I design systems that stand the test of
              time and help teams deliver on time. I have worked across multiple
              stacks (Node.js, React, TypeScript, Java, .NET), led high-impact
              projects in cloud environments (AWS, Azure, Google), and mentored
              junior, mid, and senior developers.
            </ZParagraph>

            <ZParagraph>
              I believe codebases should be lean, predictable, and
              empowering—not bloated or over-engineered. I focus on delivering
              clean abstractions, developer experience, and solutions that scale
              without turning brittle.
            </ZParagraph>
          </div>
        </ZGrid>
      </ZCard>

      <ZGrid columns={{ xl: "1fr 1fr", md: "1fr" }} gap={ZSizeFixed.Large}>
        <ZCard
          className="ZAboutMePage-contact"
          TitleProps={{
            heading: "Contact",
            subHeading: "Reach out",
            avatar: (
              <ZImage
                src="/images/about/contact.png"
                width={ZSizeFixed.Medium}
              />
            ),
          }}
        >
          <ZGrid
            columns={{ xl: "auto 1fr", sm: "1fr" }}
            align={{ items: "center" }}
          >
            <ZImage src="/images/about/linkedin.png" />
            <ZStack gap={ZSizeFixed.ExtraSmall}>
              <ZLink
                href={UrlLinkedIn}
                target="_blank"
                label={<ZSubtitle compact>LinkedIn</ZSubtitle>}
                fashion={secondary}
              />
              <ZCaption compact>
                LinkedIn is the best way to reach me about
              </ZCaption>
              <ZCaption compact>
                job opportunities and other career inquiries.
              </ZCaption>
            </ZStack>
          </ZGrid>
        </ZCard>
        <ZCard
          className="ZAboutMePage-education"
          TitleProps={{
            heading: "Education",
            subHeading: "My school",
            avatar: (
              <ZImage
                src="/images/about/education.png"
                width={ZSizeFixed.Medium}
              />
            ),
          }}
        >
          <ZGrid
            columns={{ xl: "auto 1fr", sm: "1fr" }}
            align={{ items: "center" }}
          >
            <ZImage src="/images/about/sonoma-state.png" />
            <ZStack gap={ZSizeFixed.ExtraSmall}>
              <ZLink
                href="https://www.sonoma.edu/"
                target="_blank"
                label={<ZSubtitle compact>Sonoma State University</ZSubtitle>}
                fashion={secondary}
              />
              <ZCaption compact>Bachelor's degree, Computer Science</ZCaption>
              <ZCaption compact>Minor Mathematics</ZCaption>
              <ZCaption compact>2001-2005</ZCaption>
            </ZStack>
          </ZGrid>
        </ZCard>
      </ZGrid>
    </ZStack>
  );
}
