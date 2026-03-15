// Publications Manager with PubMed API Integration
class PublicationsManager {
    constructor() {
        this.publications = [];
        this.currentPage = 1;
        this.publicationsPerPage = 20;
        this.totalPublications = 0;
        this.isLoading = false;
    }

    async fetchPublications() {
        this.isLoading = true;
        this.showLoading();

        try {
            // Step 1: Search for publications by author "Towe CW"
            const searchUrl = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=Towe+CW[Author]&retmax=500&retmode=json';
            const searchResponse = await fetch(searchUrl);
            const searchData = await searchResponse.json();

            const pubmedIds = searchData.esearchresult.idlist;
            this.totalPublications = pubmedIds.length;

            // Step 2: Fetch details for all publications
            const summaryUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${pubmedIds.join(',')}&retmode=json`;
            const summaryResponse = await fetch(summaryUrl);
            const summaryData = await summaryResponse.json();

            // Step 3: Parse and sort publications
            this.publications = pubmedIds.map(id => {
                const pub = summaryData.result[id];
                return {
                    id: id,
                    title: pub.title || 'No title available',
                    year: pub.pubdate ? pub.pubdate.split(' ')[0] : 'Unknown',
                    sortDate: pub.sortpubdate || pub.pubdate || '1900/01/01'
                };
            }).sort((a, b) => new Date(b.sortDate) - new Date(a.sortDate));

            this.renderPublications();
            this.renderPagination();
        } catch (error) {
            console.error('Error fetching publications:', error);
            this.showError();
        } finally {
            this.isLoading = false;
        }
    }

    renderPublications() {
        const publicationsList = document.getElementById('publications-list');
        if (!publicationsList) return;

        const start = (this.currentPage - 1) * this.publicationsPerPage;
        const end = start + this.publicationsPerPage;
        const paginatedPublications = this.publications.slice(start, end);

        publicationsList.innerHTML = paginatedPublications.map((pub, index) => `
            <div class="publication__item">
                <div class="publication__number">${start + index + 1}.</div>
                <div class="publication__content">
                    <h4 class="publication__title">${pub.title}</h4>
                    <p class="publication__meta">${pub.year} | <a href="https://pubmed.ncbi.nlm.nih.gov/${pub.id}/" target="_blank" class="publication__pubmed-link">
                        <img src="assets/nih-logo.png" alt="NIH PubMed" class="publication__pubmed-icon">
                        PubMed
                    </a></p>
                </div>
            </div>
        `).join('');
    }

    renderPagination() {
        const totalPages = Math.ceil(this.totalPublications / this.publicationsPerPage);
        let paginationContainer = document.getElementById('pagination-container');

        if (!paginationContainer) {
            paginationContainer = document.createElement('div');
            paginationContainer.id = 'pagination-container';
            paginationContainer.className = 'pagination';
            document.getElementById('publications-list').after(paginationContainer);
        }

        const maxVisiblePages = 5;
        let startPage = Math.max(1, this.currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        let paginationHTML = '<div class="pagination__info">Showing ' +
            ((this.currentPage - 1) * this.publicationsPerPage + 1) + '-' +
            Math.min(this.currentPage * this.publicationsPerPage, this.totalPublications) +
            ' of ' + this.totalPublications + ' publications</div>';

        paginationHTML += '<div class="pagination__controls">';

        // Previous button
        if (this.currentPage > 1) {
            paginationHTML += `<button class="pagination__btn" onclick="publicationsManager.goToPage(${this.currentPage - 1})">← Previous</button>`;
        }

        // First page
        if (startPage > 1) {
            paginationHTML += `<button class="pagination__btn" onclick="publicationsManager.goToPage(1)">1</button>`;
            if (startPage > 2) {
                paginationHTML += '<span class="pagination__ellipsis">...</span>';
            }
        }

        // Page numbers
        for (let i = startPage; i <= endPage; i++) {
            const activeClass = i === this.currentPage ? ' pagination__btn--active' : '';
            paginationHTML += `<button class="pagination__btn${activeClass}" onclick="publicationsManager.goToPage(${i})">${i}</button>`;
        }

        // Last page
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                paginationHTML += '<span class="pagination__ellipsis">...</span>';
            }
            paginationHTML += `<button class="pagination__btn" onclick="publicationsManager.goToPage(${totalPages})">${totalPages}</button>`;
        }

        // Next button
        if (this.currentPage < totalPages) {
            paginationHTML += `<button class="pagination__btn" onclick="publicationsManager.goToPage(${this.currentPage + 1})">Next →</button>`;
        }

        paginationHTML += '</div>';
        paginationContainer.innerHTML = paginationHTML;
    }

    goToPage(page) {
        this.currentPage = page;
        this.renderPublications();
        this.renderPagination();

        // Scroll to top of publications list
        document.getElementById('publications-list').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    showLoading() {
        const publicationsList = document.getElementById('publications-list');
        if (!publicationsList) return;
        publicationsList.innerHTML = '<div class="publications__loading">Loading publications from PubMed...</div>';
    }

    showError() {
        const publicationsList = document.getElementById('publications-list');
        if (!publicationsList) return;
        publicationsList.innerHTML = '<div class="publications__error">Error loading publications. Please try again later.</div>';
    }
}

// Initialize and load publications
const publicationsManager = new PublicationsManager();
document.addEventListener('DOMContentLoaded', () => {
    publicationsManager.fetchPublications();
});
