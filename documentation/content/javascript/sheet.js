/*
 * Drawing Sheet runtime helpers:
 * 1. Enforce uppercase length cap (<= 5 words and <= 40 chars) on H1-H3 headings.
 * 2. Populate Title Block DATE cell from document.lastModified when build_date is unset.
 */
(function () {
	"use strict";

	function getCleanHeadingText(heading) {
		var clone = heading.cloneNode(true);
		var anchors = clone.querySelectorAll(".headerlink");
		for (var i = 0; i < anchors.length; i++) {
			anchors[i].remove();
		}
		return clone.textContent.replace(/\s+/g, " ").trim();
	}

	function updateHeadings(root) {
		var scope = root || document;
		var headings = scope.querySelectorAll(".md-typeset h1, .md-typeset h2, .md-typeset h3");
		for (var i = 0; i < headings.length; i++) {
			var heading = headings[i];
			var text = getCleanHeadingText(heading);
			var words = text ? text.split(/\s+/).length : 0;
			if (words > 5 || text.length > 40) {
				heading.classList.add("long");
			} else {
				heading.classList.remove("long");
			}
		}
	}

	function formatLocalDate(raw) {
		var parsed = raw ? new Date(raw) : new Date();
		if (isNaN(parsed.getTime())) {
			parsed = new Date();
		}
		var y = parsed.getFullYear();
		var m = String(parsed.getMonth() + 1).padStart(2, "0");
		var d = String(parsed.getDate()).padStart(2, "0");
		return y + "-" + m + "-" + d;
	}

	function updateSheetDate(root) {
		var scope = root || document;
		var nodes = scope.querySelectorAll("[data-sheet-date]");
		for (var i = 0; i < nodes.length; i++) {
			var node = nodes[i];
			var baked = node.getAttribute("data-sheet-date");
			if (!baked) {
				node.textContent = formatLocalDate(document.lastModified);
			}
		}
	}

	function applySheetEnhancements(doc) {
		updateHeadings(doc);
		updateSheetDate(doc);
	}

	if (typeof window.document$ !== "undefined" && window.document$.subscribe) {
		window.document$.subscribe(function (doc) {
			applySheetEnhancements(doc);
		});
	} else if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", function () {
			applySheetEnhancements(document);
		});
	} else {
		applySheetEnhancements(document);
	}
})();
