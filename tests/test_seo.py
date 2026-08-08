import os
import json
import xml.etree.ElementTree as ET
from html.parser import HTMLParser

class SEOHTMLParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.html_lang = None
        self.title = None
        self.meta_tags = []
        self.json_ld = []
        self._in_title = False
        self._in_json_ld = False
        self._json_ld_data = []

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == 'html':
            self.html_lang = attrs_dict.get('lang')
        elif tag == 'title':
            self._in_title = True
        elif tag == 'meta':
            self.meta_tags.append(attrs_dict)
        elif tag == 'script' and attrs_dict.get('type') == 'application/ld+json':
            self._in_json_ld = True
            self._json_ld_data = []

    def handle_endtag(self, tag):
        if tag == 'title':
            self._in_title = False
        elif tag == 'script' and self._in_json_ld:
            self._in_json_ld = False
            self.json_ld.append("".join(self._json_ld_data))

    def handle_data(self, data):
        if self._in_title:
            self.title = data.strip()
        elif self._in_json_ld:
            self._json_ld_data.append(data)

def test_seo():
    print("=== Running SEO and Metadata Validation Tests ===")
    
    # 1. Verify index.html exists
    index_path = "index.html"
    assert os.path.exists(index_path), "index.html does not exist!"
    print("[PASS] index.html exists.")

    # Parse index.html
    with open(index_path, "r", encoding="utf-8") as f:
        html_content = f.read()

    parser = SEOHTMLParser()
    parser.feed(html_content)

    # 2. Check HTML Lang
    assert parser.html_lang == "fr", f"HTML lang should be 'fr', got '{parser.html_lang}'"
    print(f"[PASS] HTML lang is correct: {parser.html_lang}")

    # 3. Check Title
    expected_title = "Raoul Saha | Développeur Full Stack"
    assert parser.title == expected_title, f"Expected title '{expected_title}', got '{parser.title}'"
    print(f"[PASS] Title is correct: {parser.title}")

    # Helper to find meta tags
    def get_meta(name_or_property):
        for meta in parser.meta_tags:
            if meta.get('name') == name_or_property or meta.get('property') == name_or_property:
                return meta.get('content')
        return None

    # 4. Check Standard SEO Meta Tags
    description = get_meta("description")
    assert description and len(description) > 50, f"Description meta tag is invalid or too short: {description}"
    print(f"[PASS] Meta description is correct: {description[:60]}...")

    keywords = get_meta("keywords")
    assert keywords and "Raoul Saha" in keywords, "Keywords meta tag is missing or incorrect."
    print(f"[PASS] Meta keywords are present.")

    author = get_meta("author")
    assert author == "Raoul Saha", f"Expected author 'Raoul Saha', got '{author}'"
    print(f"[PASS] Meta author is correct: {author}")

    robots = get_meta("robots")
    assert robots == "index, follow", f"Expected robots 'index, follow', got '{robots}'"
    print(f"[PASS] Meta robots is correct: {robots}")

    # 5. Check Open Graph Meta Tags
    assert get_meta("og:type") == "website", "og:type is missing or incorrect"
    assert get_meta("og:url") == "https://alonesmart.github.io/", "og:url is missing or incorrect"
    assert get_meta("og:title") == "Raoul Saha | Développeur Full Stack", "og:title is missing or incorrect"
    assert "Découvrez" in get_meta("og:description"), "og:description is missing or incorrect"
    assert get_meta("og:image") == "https://alonesmart.github.io/assets/images/profile.jpeg", "og:image is missing or incorrect"
    print("[PASS] Open Graph metadata tags are fully valid and present.")

    # 6. Check Twitter Card Meta Tags
    assert get_meta("twitter:card") == "summary_large_image", "twitter:card is missing or incorrect"
    assert get_meta("twitter:url") == "https://alonesmart.github.io/", "twitter:url is missing or incorrect"
    assert get_meta("twitter:title") == "Raoul Saha | Développeur Full Stack", "twitter:title is missing or incorrect"
    assert "Découvrez" in get_meta("twitter:description"), "twitter:description is missing or incorrect"
    assert get_meta("twitter:image") == "https://alonesmart.github.io/assets/images/profile.jpeg", "twitter:image is missing or incorrect"
    print("[PASS] Twitter Card metadata tags are fully valid and present.")

    # 7. Check JSON-LD Structured Data
    assert len(parser.json_ld) > 0, "No application/ld+json script found!"
    for jd_raw in parser.json_ld:
        jd = json.loads(jd_raw)
        assert jd.get("@context") == "https://schema.org", "Structured data context is incorrect"
        assert jd.get("@type") == "Person", "Structured data type should be Person"
        assert jd.get("name") == "Raoul Saha", "Structured data name is incorrect"
        assert jd.get("jobTitle") == "Développeur Full Stack", "Structured data jobTitle is incorrect"
        assert jd.get("address", {}).get("addressCountry") == "Cameroun", "Structured data country is incorrect"
    print("[PASS] JSON-LD Structured Data (Schema.org) is well-formed and valid.")

    # 8. Check robots.txt
    assert os.path.exists("robots.txt"), "robots.txt does not exist!"
    with open("robots.txt", "r") as f:
        robots_content = f.read()
    assert "User-agent: *" in robots_content, "robots.txt is missing User-agent rule"
    assert "Sitemap:" in robots_content, "robots.txt is missing Sitemap definition"
    print("[PASS] robots.txt exists and has valid instructions.")

    # 9. Check sitemap.xml
    assert os.path.exists("sitemap.xml"), "sitemap.xml does not exist!"
    try:
        tree = ET.parse("sitemap.xml")
        root = tree.getroot()
        assert "urlset" in root.tag, "sitemap.xml root is not urlset"
    except Exception as e:
        assert False, f"sitemap.xml is not valid XML: {e}"
    print("[PASS] sitemap.xml exists and is a valid XML sitemap.")

    print("\n[SUCCESS] All SEO and Metadata tests passed successfully!")

if __name__ == "__main__":
    test_seo()
