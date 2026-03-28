from sentence_transformers import SentenceTransformer, util

class ResumeMatcher:
    def __init__(self):
        self.model = SentenceTransformer("all-MiniLM-L6-v2")

    def match(self, resume_text: str, job_text: str) -> float:
        resume_embedding = self.model.encode(resume_text, convert_to_tensor=True)
        job_embedding = self.model.encode(job_text, convert_to_tensor=True)

        similarity = util.cos_sim(resume_embedding, job_embedding)
        score = float(similarity[0][0])

        return round(score * 100, 2)  # percentage
